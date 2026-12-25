/*!
HeatClause
Copyright 2026 Anup Kumar Jha
Code under the Apache License, Version 2.0 (LICENSE). Original data and documents under CC BY 4.0.

The command line and the website carry the lwbgt package (https://github.com/zyf0717/lwbgt), which computes
wet-bulb globe temperature by the method of Liljegren and others (2008). Its notice and licences follow. Data notices
are in data/SOURCES.md.

This product includes software produced by UChicago Argonne, LLC under Contract No. DE-AC02-06CH11357 with the
Department of Energy.

The list of Emscripten authors (LICENSES/Emscripten-AUTHORS.txt) is inside the lwbgt package and is not repeated here.


===== lwbgt: NOTICE =====

lwbgt
Copyright 2026 Yifei Zheng. Project-authored work is licensed under Apache-2.0.

Includes a modified Liljegren WBGT v1.1 kernel, Copyright 2008 UChicago Argonne,
LLC. Full third-party terms are included with this distribution in
LicenseRef-UChicago-Argonne-WBGT-1.1.txt.

This product includes software produced by UChicago Argonne, LLC
under Contract No. DE-AC02-06CH11357 with the Department of Energy.


===== lwbgt: Emscripten.txt =====

Emscripten is available under 2 licenses, the MIT license and the
University of Illinois/NCSA Open Source License.

Both are permissive open source licenses, with little if any
practical difference between them.

The reason for offering both is that (1) the MIT license is
well-known, while (2) the University of Illinois/NCSA Open Source
License allows Emscripten's code to be integrated upstream into
LLVM, which uses that license, should the opportunity arise.

The full text of both licenses follows.

==============================================================================

Copyright (c) 2010-2014 Emscripten authors, see AUTHORS file.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

==============================================================================

Copyright (c) 2010-2014 Emscripten authors, see AUTHORS file.
All rights reserved.

Permission is hereby granted, free of charge, to any person obtaining a
copy of this software and associated documentation files (the
"Software"), to deal with the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

    Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimers.

    Redistributions in binary form must reproduce the above
    copyright notice, this list of conditions and the following disclaimers
    in the documentation and/or other materials provided with the
    distribution.

    Neither the names of Mozilla,
    nor the names of its contributors may be used to endorse
    or promote products derived from this Software without specific prior
    written permission. 

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE CONTRIBUTORS OR COPYRIGHT HOLDERS BE LIABLE FOR
ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS WITH THE SOFTWARE.

==============================================================================

This program uses portions of Node.js source code located in src/library_path.js,
in accordance with the terms of the MIT license. Node's license follows:

    """
        Copyright Joyent, Inc. and other Node contributors. All rights reserved.
        Permission is hereby granted, free of charge, to any person obtaining a copy
        of this software and associated documentation files (the "Software"), to
        deal in the Software without restriction, including without limitation the
        rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
        sell copies of the Software, and to permit persons to whom the Software is
        furnished to do so, subject to the following conditions:

        The above copyright notice and this permission notice shall be included in
        all copies or substantial portions of the Software.

        THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
        IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
        FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
        AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
        LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
        FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
        IN THE SOFTWARE.
    """

The musl libc project is bundled in this repo, and it has the MIT license, see
system/lib/libc/musl/COPYRIGHT

The third_party/ subdirectory contains code with other licenses. None of it is
used by default, but certain options use it (e.g., the optional closure compiler
flag will run closure compiler from third_party/).



===== lwbgt: LicenseRef-UChicago-Argonne-WBGT-1.1.txt =====

Copyright © 2008, UChicago Argonne, LLC
All Rights Reserved

WBGT, Version 1.1

James C. Liljegren
Decision & Information Sciences Division

OPEN SOURCE LICENSE

Redistribution and use in source and binary forms, with or without modification,
are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice,
   this list of conditions and the following disclaimer. Software changes,
   modifications, or derivative works, should be noted with comments and
   the author and organization’s name.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the names of UChicago Argonne, LLC or the Department of Energy
   nor the names of its contributors may be used to endorse or promote products
   derived from this software without specific prior written permission.

4. The software and the end-user documentation included with the
   redistribution, if any, must include the following acknowledgment:

   "This product includes software produced by UChicago Argonne, LLC
   under Contract No. DE-AC02-06CH11357 with the Department of Energy.”

DISCLAIMER

THE SOFTWARE IS SUPPLIED "AS IS" WITHOUT WARRANTY OF ANY KIND.

NEITHER THE UNITED STATES GOVERNMENT, NOR THE UNITED STATES DEPARTMENT OF ENERGY,
NOR UCHICAGO ARGONNE, LLC, NOR ANY OF THEIR EMPLOYEES, MAKES ANY WARRANTY, EXPRESS
OR IMPLIED, OR ASSUMES ANY LEGAL LIABILITY OR RESPONSIBILITY FOR THE ACCURACY,
COMPLETENESS, OR USEFULNESS OF ANY INFORMATION, DATA, APPARATUS, PRODUCT, OR
PROCESS DISCLOSED, OR REPRESENTS THAT ITS USE WOULD NOT INFRINGE PRIVATELY OWNED RIGHTS.


===== lwbgt: compiler-rt.txt =====

==============================================================================
The LLVM Project is under the Apache License v2.0 with LLVM Exceptions:
==============================================================================

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

    TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

    1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

    2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

    3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

    4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

    5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

    6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

    7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

    8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

    9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

    END OF TERMS AND CONDITIONS

    APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

    Copyright [yyyy] [name of copyright owner]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.


---- LLVM Exceptions to the Apache 2.0 License ----

As an exception, if, as a result of your compiling your source code, portions
of this Software are embedded into an Object form of such source code, you
may redistribute such embedded portions in such Object form without complying
with the conditions of Sections 4(a), 4(b) and 4(d) of the License.

In addition, if you combine or link compiled forms of this Software with
software that is licensed under the GPLv2 ("Combined Software") and if a
court of competent jurisdiction determines that the patent provision (Section
3), the indemnity provision (Section 9) or other Section of the License
conflicts with the conditions of the GPLv2, you may retroactively and
prospectively choose to deem waived or otherwise exclude such Section(s) of
the License, but only in their entirety and only with respect to the Combined
Software.

==============================================================================
Software from third parties included in the LLVM Project:
==============================================================================
The LLVM Project contains third party software which is under different license
terms. All such code will be identified clearly using at least one of two
mechanisms:
1) It will be in a separate directory tree with its own `LICENSE.txt` or
   `LICENSE` file at the top containing the specific license and restrictions
   which apply to that software, or
2) It will contain specific license and restriction terms at the top of every
   file.

==============================================================================
Legacy LLVM License (https://llvm.org/docs/DeveloperPolicy.html#legacy):
==============================================================================

The compiler_rt library is dual licensed under both the University of Illinois
"BSD-Like" license and the MIT license.  As a user of this code you may choose
to use it under either license.  As a contributor, you agree to allow your code
to be used under both.

Full text of the relevant licenses is included below.

==============================================================================

University of Illinois/NCSA
Open Source License

Copyright (c) 2009-2019 by the contributors listed in CREDITS.TXT

All rights reserved.

Developed by:

    LLVM Team

    University of Illinois at Urbana-Champaign

    http://llvm.org

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal with
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
of the Software, and to permit persons to whom the Software is furnished to do
so, subject to the following conditions:

    * Redistributions of source code must retain the above copyright notice,
      this list of conditions and the following disclaimers.

    * Redistributions in binary form must reproduce the above copyright notice,
      this list of conditions and the following disclaimers in the
      documentation and/or other materials provided with the distribution.

    * Neither the names of the LLVM Team, University of Illinois at
      Urbana-Champaign, nor the names of its contributors may be used to
      endorse or promote products derived from this Software without specific
      prior written permission.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE
CONTRIBUTORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS WITH THE
SOFTWARE.

==============================================================================

Copyright (c) 2009-2015 by the contributors listed in CREDITS.TXT

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.


===== lwbgt: dlmalloc.txt =====

This is a version (aka dlmalloc) of malloc/free/realloc written by
 Doug Lea and released to the public domain, as explained at
 http://creativecommons.org/publicdomain/zero/1.0/ Send questions,
 comments, complaints, performance data, etc to the author (address in the lwbgt package)


===== lwbgt: musl-libm.txt =====

src/math/__cos.c
/*
 * ====================================================
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunSoft, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 * /

src/math/__rem_pio2.c
/*
 * ====================================================
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunSoft, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 *
 * Optimized by Bruce D. Evans.
 * /

src/math/__rem_pio2_large.c
/*
 * ====================================================
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunSoft, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 * /

src/math/__sin.c
/*
 * ====================================================
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunSoft, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 * /

src/math/__tan.c
/*
 * ====================================================
 * Copyright 2004 Sun Microsystems, Inc.  All Rights Reserved.
 *
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 * /

src/math/acos.c
/*
 * ====================================================
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunSoft, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 * /

src/math/asin.c
/*
 * ====================================================
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunSoft, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 * /

src/math/atan.c
/*
 * ====================================================
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunPro, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 * /

src/math/atan2.c
/*
 * ====================================================
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunSoft, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 *
 * /

src/math/cos.c
/*
 * ====================================================
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunPro, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 * /

src/math/exp.c
/*
 * Double-precision e^x function.
 *
 * Copyright (c) 2018, Arm Limited.
 * SPDX-License-Identifier: MIT
 * /

src/math/exp_data.c
/*
 * Shared data between exp, exp2 and pow.
 *
 * Copyright (c) 2018, Arm Limited.
 * SPDX-License-Identifier: MIT
 * /

src/math/log.c
/*
 * Double-precision log(x) function.
 *
 * Copyright (c) 2018, Arm Limited.
 * SPDX-License-Identifier: MIT
 * /

src/math/log_data.c
/*
 * Data for log.
 *
 * Copyright (c) 2018, Arm Limited.
 * SPDX-License-Identifier: MIT
 * /

src/math/pow.c
/*
 * Double-precision x^y function.
 *
 * Copyright (c) 2018, Arm Limited.
 * SPDX-License-Identifier: MIT
 * /

src/math/pow_data.c
/*
 * Data for the log part of pow.
 *
 * Copyright (c) 2018, Arm Limited.
 * SPDX-License-Identifier: MIT
 * /

src/math/sin.c
/*
 * ====================================================
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunPro, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 * /

src/math/tan.c
/*
 * ====================================================
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunPro, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 * ====================================================
 * /


===== lwbgt: musl.txt =====

musl as a whole is licensed under the following standard MIT license:

----------------------------------------------------------------------
Copyright © 2005-2020 Rich Felker, et al.

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
----------------------------------------------------------------------

Authors/contributors include:

A. Wilcox
Ada Worcester
Alex Dowad
Alex Suykov
Alexander Monakov
Andre McCurdy
Andrew Kelley
Anthony G. Basile
Aric Belsito
Arvid Picciani
Bartosz Brachaczek
Benjamin Peterson
Bobby Bingham
Boris Brezillon
Brent Cook
Chris Spiegel
Clément Vasseur
Daniel Micay
Daniel Sabogal
Daurnimator
David Carlier
David Edelsohn
Denys Vlasenko
Dmitry Ivanov
Dmitry V. Levin
Drew DeVault
Emil Renner Berthing
Fangrui Song
Felix Fietkau
Felix Janda
Gianluca Anzolin
Hauke Mehrtens
He X
Hiltjo Posthuma
Isaac Dunham
Jaydeep Patil
Jens Gustedt
Jeremy Huntwork
Jo-Philipp Wich
Joakim Sindholt
John Spencer
Julien Ramseier
Justin Cormack
Kaarle Ritvanen
Khem Raj
Kylie McClain
Leah Neukirchen
Luca Barbato
Luka Perkov
M Farkas-Dyck (Strake)
Mahesh Bodapati
Markus Wichmann
Masanori Ogino
Michael Clark
Michael Forney
Mikhail Kremnyov
Natanael Copa
Nicholas J. Kain
orc
Pascal Cuoq
Patrick Oppenlander
Petr Hosek
Petr Skocik
Pierre Carrier
Reini Urban
Rich Felker
Richard Pennington
Ryan Fairfax
Samuel Holland
Segev Finer
Shiz
sin
Solar Designer
Stefan Kristiansson
Stefan O'Rear
Szabolcs Nagy
Timo Teräs
Trutz Behn
Valentin Ochs
Will Dietz
William Haddon
William Pitcock

Portions of this software are derived from third-party works licensed
under terms compatible with the above MIT license:

The TRE regular expression implementation (src/regex/reg* and
src/regex/tre*) is Copyright © 2001-2008 Ville Laurikari and licensed
under a 2-clause BSD license (license text in the source files). The
included version has been heavily modified by Rich Felker in 2012, in
the interests of size, simplicity, and namespace cleanliness.

Much of the math library code (src/math/* and src/complex/*) is
Copyright © 1993,2004 Sun Microsystems or
Copyright © 2003-2011 David Schultz or
Copyright © 2003-2009 Steven G. Kargl or
Copyright © 2003-2009 Bruce D. Evans or
Copyright © 2008 Stephen L. Moshier or
Copyright © 2017-2018 Arm Limited
and labelled as such in comments in the individual source files. All
have been licensed under extremely permissive terms.

The ARM memcpy code (src/string/arm/memcpy.S) is Copyright © 2008
The Android Open Source Project and is licensed under a two-clause BSD
license. It was taken from Bionic libc, used on Android.

The AArch64 memcpy and memset code (src/string/aarch64/*) are
Copyright © 1999-2019, Arm Limited.

The implementation of DES for crypt (src/crypt/crypt_des.c) is
Copyright © 1994 David Burren. It is licensed under a BSD license.

The implementation of blowfish crypt (src/crypt/crypt_blowfish.c) was
originally written by Solar Designer and placed into the public
domain. The code also comes with a fallback permissive license for use
in jurisdictions that may not recognize the public domain.

The smoothsort implementation (src/stdlib/qsort.c) is Copyright © 2011
Valentin Ochs and is licensed under an MIT-style license.

The x86_64 port was written by Nicholas J. Kain and is licensed under
the standard MIT terms.

The mips and microblaze ports were originally written by Richard
Pennington for use in the ellcc project. The original code was adapted
by Rich Felker for build system and code conventions during upstream
integration. It is licensed under the standard MIT terms.

The mips64 port was contributed by Imagination Technologies and is
licensed under the standard MIT terms.

The powerpc port was also originally written by Richard Pennington,
and later supplemented and integrated by John Spencer. It is licensed
under the standard MIT terms.

All other files which have no copyright comments are original works
produced specifically for use as part of this library, written either
by Rich Felker, the main author of the library, or by one or more
contibutors listed above. Details on authorship of individual files
can be found in the git version control history of the project. The
omission of copyright and license comments in each file is in the
interest of source tree size.

In addition, permission is hereby granted for all public header files
(include/* and arch/* /bits/*) and crt files intended to be linked into
applications (crt/*, ldso/dlstart.c, and arch/* /crt_arch.h) to omit
the copyright notice and permission notice otherwise required by the
license, and to use these files without any requirement of
attribution. These files include substantial contributions from:

Bobby Bingham
John Spencer
Nicholas J. Kain
Rich Felker
Richard Pennington
Stefan Kristiansson
Szabolcs Nagy

all of whom have explicitly granted such permission.

This file previously contained text expressing a belief that most of
the files covered by the above exception were sufficiently trivial not
to be subject to copyright, resulting in confusion over whether it
negated the permissions granted in the license. In the spirit of
permissive licensing, and of not having licensing issues being an
obstacle to adoption, that text has been removed.
*/

// data/bands.json
var bands_default = {
  meaning: "error = estimate - measured; 5th and 95th percentile, rounded outward to 0.1; true value lies in [estimate - p95, estimate - p05] for about 90% of hours like these",
  wbgt_c: {
    wind_m_s_upper: [
      1.5,
      2.5,
      4,
      null
    ],
    solar_w_m2_upper: [
      200,
      500,
      750,
      null
    ],
    sunlit: [
      [
        [
          -1.6,
          2.4
        ],
        [
          -0.8,
          5.4
        ],
        [
          0,
          6.8
        ],
        [
          0,
          8.8
        ]
      ],
      [
        [
          -1.7,
          1.7
        ],
        [
          -1.9,
          3.3
        ],
        [
          -1,
          5.3
        ],
        [
          -0.7,
          4.8
        ]
      ],
      [
        [
          -2.1,
          1.4
        ],
        [
          -2.1,
          2.7
        ],
        [
          -1.5,
          4
        ],
        [
          -1.5,
          2.9
        ]
      ],
      [
        [
          -1.7,
          1.5
        ],
        [
          -1.8,
          2.5
        ],
        [
          -1.7,
          2.5
        ],
        [
          -1.7,
          2.2
        ]
      ]
    ],
    night: [
      -1.8,
      0.9
    ],
    highest_lower_end_meaning: "for each wind row in sunlight, the 5th percentile of the meters when the estimate was 32 or more, the lower of the two countries; the lower end of a range never lies above it",
    highest_lower_end_c: [
      26.1,
      27.6,
      28.8,
      28.8
    ]
  },
  air_c: [
    -2.6,
    2.9
  ],
  heat_index_f: [
    -8,
    6.3
  ],
  kma_c: [
    -2,
    1.6
  ]
};

// src/core/bands.ts
var pair = (b) => [b[0], b[1]];
var AIR_BAND = pair(bands_default.air_c);
var HEAT_INDEX_BAND = pair(bands_default.heat_index_f);
var KMA_BAND = pair(bands_default.kma_c);
function wbgtBand(windMs, solarWm2, estimateC) {
  const w = bands_default.wbgt_c;
  if (solarWm2 <= 0) return pair(w.night);
  const wind = w.wind_m_s_upper.findIndex((u) => u === null || windMs < u);
  const sun2 = w.solar_w_m2_upper.findIndex((u) => u === null || solarWm2 <= u);
  const [p05, p95] = pair(w.sunlit[wind]?.[sun2]);
  return [p05, Math.max(p95, estimateC - w.highest_lower_end_c[wind])];
}
var WBGT_CAP_C = 28;
var AIR_CAP_F = 100;

// src/core/clock.ts
var formatters = /* @__PURE__ */ new Map();
function formatter(zone) {
  let f = formatters.get(zone);
  if (!f) {
    try {
      f = new Intl.DateTimeFormat("en-GB", {
        timeZone: zone,
        hourCycle: "h23",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      throw new RangeError(
        `"${zone}" is not a time zone this device knows. Use a name such as Asia/Kolkata.`
      );
    }
    formatters.set(zone, f);
  }
  return f;
}
var pad = (n) => String(n).padStart(2, "0");
function localClock(utc, zone) {
  const s = formatter(zone).format(utc);
  return {
    date: `${s.slice(6, 10)}-${s.slice(3, 5)}-${s.slice(0, 2)}`,
    hour: Number(s.slice(12, 14)),
    minute: Number(s.slice(15, 17))
  };
}
function offsetMinutes(utc, zone) {
  const c = localClock(utc, zone);
  return Math.round((Date.parse(`${c.date}T${pad(c.hour)}:${pad(c.minute)}Z`) - utc) / 6e4);
}
function parseDate(date) {
  const t = Date.parse(`${date}T00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== date)
    throw new RangeError(`"${date}" is not a date. Write it as year-month-day, such as 2024-05-30.`);
  return date;
}
function zonedToUtc(date, hour, minute, zone) {
  const wall = Date.parse(`${date}T${pad(hour)}:${pad(minute)}Z`);
  const offsets = new Set([-26, -13, 0, 13, 26].map((h) => offsetMinutes(wall + h * 36e5, zone)));
  return [...offsets].map((o) => wall - o * 6e4).filter((t) => {
    const c = localClock(t, zone);
    return c.date === date && c.hour === hour && c.minute === minute;
  }).sort((a, b) => a - b);
}
var QUARTER = 9e5;
function dayColumns(date, zone) {
  parseDate(date);
  const guess = Date.parse(`${date}T00:00Z`) - offsetMinutes(Date.parse(`${date}T12:00Z`), zone) * 6e4;
  const columns = [];
  let offset = Number.NaN;
  for (let t = guess - 3 * 36e5; t < guess + 28 * 36e5; t += QUARTER) {
    const c = localClock(t, zone);
    if (c.date !== date) continue;
    const o = c.hour * 60 + c.minute - t / 6e4;
    const last = columns.at(-1);
    if (last && last.hour === c.hour && o === offset) last.endUtc = t + QUARTER;
    else columns.push({ hour: c.hour, startUtc: t, endUtc: t + QUARTER });
    offset = o;
  }
  return columns;
}

// src/core/draft.ts
var MONTHS = {
  en: "January February March April May June July August September October November December".split(" "),
  hi: "\u091C\u0928\u0935\u0930\u0940 \u092B\u093C\u0930\u0935\u0930\u0940 \u092E\u093E\u0930\u094D\u091A \u0905\u092A\u094D\u0930\u0948\u0932 \u092E\u0908 \u091C\u0942\u0928 \u091C\u0941\u0932\u093E\u0908 \u0905\u0917\u0938\u094D\u0924 \u0938\u093F\u0924\u0902\u092C\u0930 \u0905\u0915\u094D\u091F\u0942\u092C\u0930 \u0928\u0935\u0902\u092C\u0930 \u0926\u093F\u0938\u0902\u092C\u0930".split(" ")
};

// src/core/duties.ts
var ORDER = [
  "stop",
  "limit-exceeded",
  "rest",
  "limit-hours",
  "adapt",
  "rotate",
  "one-of",
  "procedure",
  "shade",
  "water"
];
var restPerHour = (d) => d.minutes && d.everyMinutes ? d.minutes * 60 / d.everyMinutes : 0;
function compareDuties(a, b) {
  return Number(a.strength === "recommended") - Number(b.strength === "recommended") || ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind) || restPerHour(b) - restPerHour(a);
}
function breaksMeet(duty, breaks, workMinutes) {
  if (!duty.minutes || !duty.everyMinutes) throw new RangeError("This duty does not set minutes of rest.");
  const { minutes: minutes2, everyMinutes } = duty;
  if (duty.mayBeCombined) {
    const periods = Math.floor(workMinutes / everyMinutes);
    return breaks.reduce((sum, b) => sum + b.minutes, 0) >= periods * minutes2;
  }
  for (let start = 0; start + everyMinutes <= workMinutes; start += everyMinutes) {
    const mine = breaks.filter((b) => b.atMinute >= start && b.atMinute < start + everyMinutes);
    const rested = duty.mayBeSplit === false ? Math.max(0, ...mine.map((b) => b.minutes)) : mine.reduce((sum, b) => sum + b.minutes, 0);
    if (rested < minutes2) return false;
  }
  return true;
}

// node_modules/lwbgt/dist/abi.js
var integerFields = [
  "year",
  "month",
  "day",
  "hour",
  "minute",
  "gmt_offset_hours",
  "averaging_minutes"
];
var doubleFields = [
  "latitude_deg_north",
  "longitude_deg_east",
  "solar_w_m2",
  "pressure_hpa",
  "air_temperature_c",
  "relative_humidity_percent",
  "wind_speed_m_s",
  "wind_height_m",
  "vertical_temperature_difference_c"
];
var hourOffset = integerFields.indexOf("hour") * 4;
var gmtOffset = integerFields.indexOf("gmt_offset_hours") * 4;
var urbanOffset = integerFields.length * 4;
var doubleStart = urbanOffset + 4;
var inputSize = doubleStart + doubleFields.length * 8;
var outputSize = 24;
var chunkRows = 4096;
var maxRows = 1e6;
function isInt32(value) {
  return Number.isInteger(value) && value >= -2147483648 && value <= 2147483647;
}
function writeInput(view, offset, input, row) {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    throw new TypeError(`inputs[${row}] must be an Input record`);
  }
  for (let index = 0; index < integerFields.length; index++) {
    const field = integerFields[index];
    const value = input[field];
    if (!isInt32(value))
      throw new TypeError(`inputs[${row}].${field} must be an int32`);
    view.setInt32(offset + index * 4, value, true);
  }
  const urban = input.urban;
  if (urban !== 0 && urban !== 1)
    throw new TypeError(`inputs[${row}].urban must be 0 or 1`);
  view.setInt32(offset + urbanOffset, urban, true);
  const hour = view.getInt32(offset + hourOffset, true);
  const gmt = view.getInt32(offset + gmtOffset, true);
  if (!isInt32(hour - gmt)) {
    throw new RangeError(`inputs[${row}] hour minus gmt_offset_hours must fit in an int32`);
  }
  for (let index = 0; index < doubleFields.length; index++) {
    const field = doubleFields[index];
    const value = input[field];
    if (typeof value !== "number") {
      throw new TypeError(`inputs[${row}].${field} must be a number`);
    }
    view.setFloat64(offset + doubleStart + index * 8, value, true);
  }
}
function readResult(view, offset) {
  return {
    status: view.getInt32(offset, true),
    estimated_wind_speed_m_s: view.getFloat32(offset + 4, true),
    globe_temperature_c: view.getFloat32(offset + 8, true),
    natural_wet_bulb_c: view.getFloat32(offset + 12, true),
    psychrometric_wet_bulb_c: view.getFloat32(offset + 16, true),
    wbgt_c: view.getFloat32(offset + 20, true)
  };
}
function bind(kernel) {
  function calculate_batch(inputs, options) {
    if (options !== void 0 && (typeof options !== "object" || options === null || Array.isArray(options) || Object.keys(options).some((key) => key !== "psychrometric" && key !== "kernel"))) {
      throw new TypeError("options must be a CalculateOptions record");
    }
    const { psychrometric, kernel: version2 } = options ?? {};
    if (psychrometric !== void 0 && typeof psychrometric !== "boolean") {
      throw new TypeError("options.psychrometric must be a boolean");
    }
    if (version2 !== void 0 && version2 !== "v1" && version2 !== "v2") {
      throw new TypeError('options.kernel must be "v1" or "v2"');
    }
    const flags = psychrometric === false ? 1 : 0;
    const solve = version2 === "v2" ? kernel._lwbgt_calc_batch_ex_v2 : kernel._lwbgt_calc_batch_ex_v1;
    if (!Array.isArray(inputs))
      throw new TypeError("inputs must be an array");
    const count = inputs.length;
    if (!Number.isInteger(count) || count < 0 || count > maxRows) {
      throw new RangeError(`input array length must be between 0 and ${maxRows}`);
    }
    if (count === 0)
      return [];
    const capacity = Math.min(count, chunkRows);
    const inputBytes = capacity * inputSize;
    const pointer = kernel._malloc(inputBytes + capacity * outputSize);
    if (pointer === 0)
      throw new RangeError("WASM allocation failed");
    const output = pointer + inputBytes;
    try {
      const results = new Array(count);
      const staged = new Uint8Array(inputBytes);
      const inputView = new DataView(staged.buffer);
      for (let start = 0; start < count; start += capacity) {
        const length = Math.min(capacity, count - start);
        for (let i = 0; i < length; i++) {
          writeInput(inputView, i * inputSize, inputs[start + i], start + i);
        }
        kernel.HEAPU8.set(staged.subarray(0, length * inputSize), pointer);
        const status = solve.call(kernel, pointer, output, length, flags);
        if (status !== 0)
          throw new Error(`lwbgt batch ABI returned ${status}`);
        const outputView = new DataView(kernel.HEAPU8.buffer, output, length * outputSize);
        for (let i = 0; i < length; i++) {
          results[start + i] = readResult(outputView, i * outputSize);
        }
      }
      return results;
    } finally {
      kernel._free(pointer);
    }
  }
  return {
    calculate(input, options) {
      return calculate_batch([input], options)[0];
    },
    calculate_batch,
    esat(temperature_k, phase) {
      if (typeof temperature_k !== "number")
        throw new TypeError("temperature_k must be a number");
      if (phase !== 0 && phase !== 1)
        throw new TypeError("phase must be 0 (water) or 1 (ice)");
      return kernel._esat(temperature_k, phase);
    }
  };
}

// node_modules/lwbgt/dist/kernel.mjs
async function Module(moduleArg = {}) {
  var moduleRtn;
  var Module2 = moduleArg;
  var ENVIRONMENT_IS_WEB = !!globalThis.window;
  var ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope;
  var ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != "renderer";
  var arguments_ = [];
  var thisProgram = "./this.program";
  var _scriptName = import.meta.url;
  var scriptDirectory = "";
  var readAsync, readBinary;
  if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
    try {
      scriptDirectory = new URL(".", _scriptName).href;
    } catch {
    }
    {
      if (ENVIRONMENT_IS_WORKER) {
        readBinary = (url) => {
          var xhr = new XMLHttpRequest();
          xhr.open("GET", url, false);
          xhr.responseType = "arraybuffer";
          xhr.send(null);
          return new Uint8Array(xhr.response);
        };
      }
      readAsync = async (url) => {
        var response = await fetch(url, { credentials: "same-origin" });
        if (response.ok) {
          return response.arrayBuffer();
        }
        throw new Error(response.status + " : " + response.url);
      };
    }
  } else {
  }
  var out = console.log.bind(console);
  var err = console.error.bind(console);
  var wasmBinary;
  var ABORT = false;
  function binaryDecode(bin) {
    for (var i2 = 0, l = bin.length, o = new Uint8Array(l), c; i2 < l; ++i2) {
      c = bin.charCodeAt(i2);
      o[i2] = ~c >> 8 & c;
    }
    return o;
  }
  var readyPromiseResolve, readyPromiseReject;
  var HEAP8, HEAPU8, HEAP16, HEAPU16, HEAP32, HEAPU32, HEAPF32, HEAPF64;
  var HEAP64, HEAPU64;
  var runtimeInitialized = false;
  function updateMemoryViews() {
    var b = wasmMemory.buffer;
    HEAP8 = new Int8Array(b);
    HEAP16 = new Int16Array(b);
    Module2["HEAPU8"] = HEAPU8 = new Uint8Array(b);
    HEAPU16 = new Uint16Array(b);
    HEAP32 = new Int32Array(b);
    HEAPU32 = new Uint32Array(b);
    HEAPF32 = new Float32Array(b);
    HEAPF64 = new Float64Array(b);
    HEAP64 = new BigInt64Array(b);
    HEAPU64 = new BigUint64Array(b);
  }
  function preRun() {
    if (Module2["preRun"]) {
      if (typeof Module2["preRun"] == "function") Module2["preRun"] = [Module2["preRun"]];
      while (Module2["preRun"].length) {
        addOnPreRun(Module2["preRun"].shift());
      }
    }
    callRuntimeCallbacks(onPreRuns);
  }
  function initRuntime() {
    runtimeInitialized = true;
    wasmExports["__wasm_call_ctors"]();
  }
  function postRun() {
    if (Module2["postRun"]) {
      if (typeof Module2["postRun"] == "function") Module2["postRun"] = [Module2["postRun"]];
      while (Module2["postRun"].length) {
        addOnPostRun(Module2["postRun"].shift());
      }
    }
    callRuntimeCallbacks(onPostRuns);
  }
  function abort(what) {
    Module2["onAbort"]?.(what);
    what = "Aborted(" + what + ")";
    err(what);
    ABORT = true;
    what += ". Build with -sASSERTIONS for more info.";
    var e = new WebAssembly.RuntimeError(what);
    readyPromiseReject?.(e);
    throw e;
  }
  var wasmBinaryFile;
  function findWasmBinary() {
    return binaryDecode('\0asm\0\0\0\x85`|\x7F|`||`\x7F\x7F`|||`\x7F\x7F\x7F\x7F\x7F`||\x7F|`\x7F|`~\x7F`\x7F\0`\0\0`\v|||||\x7F\x7F\x7F\x7F\x7F\x7F\0`\b}}}}}}\x7F\x7F}`}}`|\x7F}`\x7F\x7F||}`\x7F\x7F\x7F\x7F}`|\x7F\x7F`\x7F||`|\x7F`|\0`\0\x7Fenvemscripten_resize_heap\0,+	\n\v\f\r\0\0\0\x07\x07\0\b\bp\x80\x80\b\x7FA\xD0\xF8\v\x07\xD8\vmemory\0__wasm_call_ctors\0esat\0__indirect_function_table\0lwbgt_calc_batch_ex_v1\0\nlwbgt_calc_batch_ex_v2\0\vmalloc\0*free\0+_emscripten_stack_restore\0&_emscripten_stack_alloc\0\'emscripten_stack_get_current\0(	\b\0A\v\b\f\x88\n\xE6\xC5+\0\v\xA4\b|\x7F#\0A0k"$\0 Dr\xB0\xED\xA3	\x8A\xEF?\xA2D\x9C\xC4 \xB0rXv@\xA0D\0\0\0\0\0\x80v@\xA3 AjD-DT\xFB!@\xA2"\v \v\xA0"\f!\r \n \vD?\x8Cm\x91\xBF\xA2D8\xBE\xF6\xCC\x92\0\xF0?\xA0 \rD\xD2\xFB\xC6\xD7\x9EY"\xBF\xA2\xA09\0 \v#!\v \f#!\f  D\xD4e\x8Cjl\x8A\xEF?\xA2D\x8F\xC2\xF5(\\\x87q@\xA0D\0\0\0\0\0\x80v@\xA3 A\bjD-DT\xFB!@\xA2 \vD\xA4p=\n\xD7\xA3\xFE?\xA2 \fD{\xAEG\xE1z\x94?\xA2\xA0D9\x9DR\xA2F\xDF\x91?\xA2\xA0"\v#"\f DH\xAF\xBC\x9A\xF2\xD7\x9A\xBE\xA2D\xAA\xF1\xD2Mbp7@\xA0D9\x9DR\xA2F\xDF\x91?\xA2"\r\xA2 \v"D-DT\xFB!@\xA0  D\0\0\0\0\0\0\0\0c\x1BD-DT\xFB!@\xA3 A(jD\0\0\0\0\0\x008@\xA29\0  \f \r#\xA2"\v9\0@ D\0\0\0\0\0\0.@\xA3 D2\xF1\xE76\v\xF0?\xA2 \0 \0 \0D\xCE\xC9\xE63\xDA\xBE\xA2D\xEBt \xEB\xA9\xD5\xB7?\xA0\xA2D\x8F\xFF\xD7z`A\xA0\xA2D\xB3A&\xA3\x8B\xD7@\xA0D\0\0\0\0\0 \xAC@\xA3D\0\0\0\0\0\x008@\xA3 AjD\0\0\0\0\0\x008@\xA2"D\0\0\0\0\0\x008@\xA0  D\0\0\0\0\0\0\0\0c\x1B\xA0\xA0D\0\0\0\0\0\x008@\xA3 A jD\0\0\0\0\0\x008@\xA2"D\0\0\0\0\0\x008@\xA0  D\0\0\0\0\0\0\0\0c\x1B +\0\xA1"D\0\0\0\0\0\0(\xC0c@ D\0\0\0\0\0\x008@\xA0!\f\v D\0\0\0\0\0\0(@dE\r\0 D\0\0\0\0\0\x008\xC0\xA0!\v D\0\0\0\0\0\x008@\xA3D-DT\xFB!@\xA2"\f! \v! D9\x9DR\xA2F\xDF\x91?\xA2"\0! \x07 \0#" \v#"\r\xA2   \xA2"\xA2\xA0"9\0 !\vD\0\0\0\0\0\0\0\0!\0  \f#\x9A\xA2 \v\xA3  \r\xA2  \xA2\xA1 \v\xA3"\v! 	D-DT\xFB!@ \v\f"\v\xA1 \v D\0\0\0\0\0\0\0\0c\x1B9\0  +\0D\xF8\xC1c\xDC\xA5L@\xA29\0 \x07 \x07+\0D\xF8\xC1c\xDC\xA5L@\xA29\0 	 	+\0D\xF8\xC1c\xDC\xA5L@\xA29\0 %!@ \x07+\0"\vD\0\0\0\0\0\0\xF0\xBFc\r\0 D\0\0\0\0`\xE3VA \x99Db\xEC\xCE$\xFB!\xF9?c\x1B"D\0\0\0\0`\xE3VAa\r\0 \vD\x9A\x99\x99\x99\x9993@c@ \b \v \vD\xF1h\xE3\x88\xB5\xF8\xF4>\xA2Dn\xA3\xBC\x94?\xA0\xA2DH\xBF}8g\xC4?\xA0D\0\0\0\0\0\xAA\x8F@\xA2"9\0  \x07+\0"\0 \0Do\x83\xC0\xCA\xA1\xB5?\xA2D)\\\x8F\xC2\xF5(\xE0?\xA0\xA2D\0\0\0\0\0\0\xF0?\xA0D\0\0\0\0\0\0r@\xA2\xA3!\0\f\vD\x88\xFC \xB8\xB7H\x90? \xA3!\0\v \b \x009\0 \x07 \x07+\0 \0\xA09\0 A0j$\0\v\x90\b|\x7F} @ \xBBD333333\xE3?\xA2D\0\0\0\0\0\0\xF0? \xBB"\b\xA1DG\xA3\xD1h4\xF1?\xA2 \xBB\f\xB6\xBB%D-DT\xFB!	@\xA3Di4\x8DF\xA3\xB1?\xA0 \b\xA2\xA0D\xCD\xCC\xCC\xCC\xCC\xCC\xDC?\xA0\xA2!\v\v \xBB"\bD\xA4p=\n\xD7\xA3\xC0? \bD\xA4p=\n\xD7\xA3\xC0?d\x1B!\f \xBBD\0\0\0\0\0\0Y@\xA2!\r C\0P}D\x95\xBB! \xB3! \x07*\0! \0\xBB! \x07*!@ \0 \x92C\0\0\0?\x94"\xBB"	D\xB8\x85\xEBQ\xF8<@\xA2\x9FDt\xB8\xAA1Gd\xC6>\xA2 C\0\0\xC2B\x95\xBBD333333\x07\xC0\xA0D\x9A\x99\x99\x99\x99\x99\xD9\xBF\xA3D\x9C\xC4 \xB0rh\xA1?\xA2D\xF8S\xE3\xA5\x9B\xC4\xF0?\xA0\xB6C\xB2RQA\x94\xBB\xA3\xB6"\xBB"\bD\xE0\rs\xCA\xFDH\x95@\xA2\xB6 \f \r 	D2\xF9<\xEE\xF8\xEFq@\xA2\xA3\xB6"\xBB\xA2D\0\0\0@\b\xAC|?\xA2 \b\xA3\xB6\xBBD\0\0\x00033\xE3?D\0\0\0`\xE7\xFB\xD1?\xA2D\xB2+\xEB[/\xF9\xEB?\xA2\xB6\x94CB`\xE5;\x95!} E@ \xBB!\bC\0\0\0\0\f\v \v \x07+\b \xBB"\bD\0\0\0\0\0\0@\xA1DQ\xDC\x7F\x80\xA0\xEAl>\xA2\xA0\xB6\v! \bDfffffq\xC0\xA0 \bD\xD7\xA3p=\n@\xC0\xA0\xA3\xB6\xBBD\x8D\x97n\x83\x801@\xA2!\n D\xBFMG7\xA3\x92\xE7?   CX\'\x92C\x95\xBBD\0\0\0@\b\xAC@D\0\0\0 \xE8\xDA7?\xA2D\0\0\0\x80#\xF23@\xA2D\0\0\0 \xD6]\\@\xA2D\0\0\0@\xF53\xD3?\xA2 \xA3D-C\xEB\xE26?\xA2\xB6\x94\x95\xBB\xA3D\0\0\0 \x85\xEB\xE1?Dfffff\x92s@ 	\xA1D\0\0\0\0\0\0>\xC0\xA3D\0\0\0\0\xC0[\xF1@\xA2D\0\0\0\0\xC2]BA\xA0\xB6\xBBD\xB6\x1B\xDEN\xEE6\x99\xC0\xA3 \nD\xC2\x86\xA7W\xCAr@\xA2\xB6\xBBD\xAA\xF1\xD2Mb\xF0?\xA2\xB6" \x93\xBB\xA2  \x93\xBB\xA3\xA2\xA0  \x95 \x94\xBB\xA0\xB6"\xBB!	  \x93\x8B\xBB"\nD{\xAEG\xE1z\x94?cE@ \bD\xCD\xCC\xCC\xCC\xCC\xCC\xEC?\xA2 	D\x9A\x99\x99\x99\x99\x99\xB9?\xA2\xA0\xB6! A1I! Aj! \r\v\v 	Dfffffq\xC0\xA0\xB6C\0<\xC6 \nD{\xAEG\xE1z\x94?c\x1B\vE| \0\xBB"Dfffffq\xC0\xA0 D\xD7\xA3p=\n@\xC0\xA0\xA3\xB6\xBBD\x8D\x97n\x83\x801@\xA2D\xC2\x86\xA7W\xCAr@\xA2\xB6\xBBD\xAA\xF1\xD2Mb\xF0?\xA2\xB6\vh\0DV-r@D\xC2\x86\xA7W\xCAr@ \x1BD\xC1\xCA\xA1E\xB6s6@D\x8D\x97n\x83\x801@ \x1B \0\xB6\xBB"\0Dfffffq\xC0\xA0D333333\xE3\xBFD\xD7\xA3p=\n@\xC0 \x1B \0\xA0\xA3\xB6\xBB\xA2\xA2\xB6\xBBD\xAA\xF1\xD2Mb\xF0?\xA2\xB6\v\x9D|\x7F}D\0\0\0\0\0\0\xF8\x7F!@ \0D\0\0\0\0\0\0\0\0e\r\0 \0 *\0\xBB\xA0D\0\0\0\0\0\0\xE0?\xA2"D\0\0\0\0\0\0\x906e\r\0 \xB6"\b\xBB"D\xB8\x85\xEBQ\xF8<@\xA2\x9FDt\xB8\xAA1Gd\xC6>\xA2 \bC\0\0\xC2B\x95\xBBD333333\x07\xC0\xA0D\x9A\x99\x99\x99\x99\x99\xD9\xBF\xA3D\x9C\xC4 \xB0rh\xA1?\xA2D\xF8S\xE3\xA5\x9B\xC4\xF0?\xA0\xB6C\xB2RQA\x94\xBB\xA3\xB6\xBB"D\xE0\rs\xCA\xFDH\x95@\xA2\xB6 *\b\xBB"D\xA4p=\n\xD7\xA3\xC0? D\xA4p=\n\xD7\xA3\xC0?d\x1B *\xBBD\0\0\0\0\0\0Y@\xA2 D2\xF9<\xEE\xF8\xEFq@\xA2\xA3\xB6\xBB\xA2D\0\0\0 u\xAA?\xA2 \xA3\xB6\xBB\x9FD333333\xE3?\xA2D\x8Dv\\\x93\xE6\xEC?\xA2D\0\0\0\0\0\0\0@\xA0\xB6\x94C\xA9P=\x95"\b\xBC"\x07A\xFF\xFF\xFF\xFF\x07q"E \x07A\0H"\x07 AkA\xFF\xFF\xFFIqr A\x80\x80\x80\xFC\x07Fr A\x80\x80\x80\xFC\x07Kr A\x80\x80\x80kA\x80\x80\x80\xF8\x07I \x07qr\r\0 + + \0 \0\xA2" \xA2\xA1DQ\xDC\x7F\x80\xA0\xEAl>\xA2\xA0 \0 *\0\xBB\xA1 \b\xBB\xA2\xA1!\v \v\xEB\b\x07\x7F\b|}~#\0A\xF0\0k"$\0@@   \0\0\0"\v\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0T@ !\f\v   \0\0\0!\vC\0<\xC6!  e\r \v\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0Z\r !@A!\x07  \xA0D\0\0\0\0\0\0\xE0?\xA2"\r a\r  \ra\r \r  \0\0\0"\f \v \f\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0T"\x1B!\v  \r \x1B! \r  \x1B! Aj"A\xC0\0G\r\0\v\v \vD\0\0\0\0\0\0\0\0a@ Dfffffq\xC0\xA0\xB6!\f\v  9P  \v9X  )P7`  )X7hD\0\0\0\0\0\0\0@!A\0!@@C\0<\xC6! A\0 \x07\x1B\rA!\bA!	@ E@    \xA1"9@    \0\0\0"\f9H +h! \f\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83"B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0Z@A\0! +`! !\f !\v@@ \v \xA0D\0\0\0\0\0\0\xE0?\xA2"\r a\r\0 \v \ra\r\0 \r  \0\0\0" \f \xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0T"\x1B!\f \v \r \x1B!\v \r  \x1B! Aj"A\xC0\0G\r\v\v  \f9H  9@\v \fD\0\0\0\0\0\0\0\0a\r D\0\0\0\0\0\0\0\0a\r D\0\0\0\0\0\0\0\0c \fD\0\0\0\0\0\0\0\0cs\r  )H7h  )@7` B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xF7\xFF\0V  ar!	\v \x07E@   \xA0"9@    \0\0\0"\f9H +X! \f\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83"B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0Z@A\0! +P!\v !\f@@  \v\xA0D\0\0\0\0\0\0\xE0?\xA2"\r \va\r\0  \ra\r\0 \r  \0\0\0" \f \xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0T"\x1B!\f  \r \x1B! \r \v \x1B!\v Aj"A\xC0\0G\r\v\v  \f9H  \v9@\v D\0\0\0\0\0\0\0\0a\r \fD\0\0\0\0\0\0\0\0a\r \fD\0\0\0\0\0\0\0\0c D\0\0\0\0\0\0\0\0cs\r  )H7X  )@7P B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xF7\xFF\0V!\b\v  \xA0! \b!\x07 	! \nAj"\nAG\r\f\v\v  )H78  )@70  )`7   )h7( \0  A0j A j	!\f\v  )X7  )P7  )@7\0  )H7\b \0  Aj 	!\v A\xF0\0j$\0 \v\xE9\x7F|}D\0\0\0\0\0\0\xF8\x7F!@ \0D\xD7\xA3p=\n@@e\r\0 \0 *\0\xBB\xA0D\0\0\0\0\0\0\xE0?\xA2"D\0\0\0\0\0\0\x906e\r\0Dfffff\x92s@ \xB6"\b\xBB"\xA1D\0\0\0\0\0\x84\xA2@\xA2D\0\0\0\0\xC2]BA\xA0"D\0\0\0\0\0\0\0\0dE\r\0 \0\xB6"\f *"	]E\r\0 *!\v \b\xBBD\xB8\x85\xEBQ\xF8<@\xA2\x9FDt\xB8\xAA1Gd\xC6>\xA2 \bC\0\0\xC2B\x95\xBBD333333\x07\xC0\xA0D\x9A\x99\x99\x99\x99\x99\xD9\xBF\xA3D\x9C\xC4 \xB0rh\xA1?\xA2D\xF8S\xE3\xA5\x9B\xC4\xF0?\xA0\xB6C\xB2RQA\x94\xBB\xA3\xB6"\n \bCX\'\x92C\x95\xBBD\0\0\0@\b\xAC@D\0\0\0 \xE8\xDA7?\xA2D\0\0\0\x80#\xF23@\xA2D\0\0\0 \xD6]\\@\xA2D\0\0\0@\xF53\xD3?\xA2 \vC\0P}D\x95\xBB\xA3D-C\xEB\xE26?\xA2\xB6 	\xBBD\0\0\0\0\0\0Y@\xA2 D2\xF9<\xEE\xF8\xEFq@\xA2\xA3\xB6"\b\x94\x95"	\xBC"A\xFF\xFF\xFF\xFF\x07q"E A\0H" AkA\xFF\xFF\xFFIqr A\x80\x80\x80\xFC\x07Fr A\x80\x80\x80\xFC\x07Kr A\x80\x80\x80kA\x80\x80\x80\xF8\x07I qr\r\0 \n\xBB"D\xE0\rs\xCA\xFDH\x95@\xA2\xB6 *\b\xBB"\x07D\xA4p=\n\xD7\xA3\xC0? \x07D\xA4p=\n\xD7\xA3\xC0?d\x1B \b\xBB\xA2D\0\0\0@\b\xAC|?\xA2 \xA3\xB6\xBBD\0\0\x00033\xE3?D\0\0\0`\xE7\xFB\xD1?\xA2D\xB2+\xEB[/\xF9\xEB?\xA2\xB6\x94CB`\xE5;\x95"\b\xBC"A\xFF\xFF\xFF\xFF\x07q"E A\0H" AkA\xFF\xFF\xFFIqr A\x80\x80\x80\xFC\x07Fr A\x80\x80\x80\xFC\x07Kr A\x80\x80\x80kA\x80\x80\x80\xF8\x07I qr\r\0 ( | + + \0 \0\xA2" \xA2\xA1DQ\xDC\x7F\x80\xA0\xEAl>\xA2\xA0D\0\0\0\0\0\0\0\0\v! *\f!\n *!\vD\xBFMG7\xA3\x92\xE7? 	\xBB\xA3D\0\0\0 \x85\xEB\xE1?!  *\0\xBB \0\xA1  D\xB6\x1B\xDEN\xEE6\x99\xC0\xA3 \f\xBB"\0 \n\xBB\xA1\xA2 \v\xBB \0\xA1\xA3\xA2\xA0 \b\xBB\xA2\xA0!\v \v\xD0\n| +\0!\n +\b"\vD\0\0\0\0\0\0\0\0a@ \nDfffffq\xC0\xA0\xB6\v +\0!\f +\b"\rD\0\0\0\0\0\0\0\0b@A\0! \n! \f!\x07 \v! \r!	@@ \x07 \xA1"\bD-C\xEB\xE26?e@  	a\r  \b \xA2 	 \xA1\xA3\xA1" fE\r  \x07eE\r   \0\0\0\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xF7\xFF\0V\r Dfffffq\xC0\xA0\xB6\v@@ \v \ra\r\0 \n \v \f \n\xA1\xA2 \r \v\xA1\xA3\xA1" dE\r\0  \x07c\r\v  	a\r  \b \xA2 	 \xA1\xA3\xA1!\v  dE\r\0  \x07cE\r\0@  \xA1D-C\xEB\xE26\n?c@ D-C\xEB\xE26\n?\xA0!\f\v \x07 \xA1D-C\xEB\xE26\n?cE\r\0 \x07D-C\xEB\xE26\n\xBF\xA0!\v   \0\0\0"\b\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xF7\xFF\0V\r\0 \bD\0\0\0\0\0\0\0\0a@ Dfffffq\xC0\xA0\xB6\v   \bD\0\0\0\0\0\0\0\0c D\0\0\0\0\0\0\0\0cs"\x1B!  \x07 \x1B!\x07  \b \x1B! \b 	 \x1B!	 \r!\v \f!\n \b!\r !\f Aj"A\bG\r\v\vA\0!@  \x07\xA0D\0\0\0\0\0\0\xE0?\xA2"\b  \0\0\0"\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xF7\xFF\0X@ \x07 \xA1D-C\xEB\xE26?eE D\0\0\0\0\0\0\0\0bqE@ \bDfffffq\xC0\xA0\xB6\v \b  D\0\0\0\0\0\0\0\0c D\0\0\0\0\0\0\0\0csE D\0\0\0\0\0\0\0\0bq"\x1B! \x07 \b \x1B!\x07   \x1B! Aj"A\xC0\0G\r\v\vC\0<\xC6\v \fDfffffq\xC0\xA0\xB6\v\x99\n|\x7F\b}~A!@ AK\r\0 E@A\0\v \0E\r\0 E\r\0A\0!@ \0 A\xE8\0lj"+P!  Alj"A\x80\xF8\xF0\xB0|6  \xB68  (\0! (! (\b! (\f! (!\x1B (! (! + ! +(! +0!\b +8!\v +@!	 +H!\n +P!\x07 +X! +`!\f (! Aj! A\bj! A\fj!A\0 Aj \x1B! Aj!#\0A@j"$\0\x7F@@@\x7F@\x7F@@ A\x82kA\x9C\x7FI\r\0 \xB6\xBB"\r\x99D\0\0\0\0\0\x80V@d\r\0 \xB6\xBB"\x99D\0\0\0\0\0\x80f@d\r\0 \xB7 \xB7\xA1 \x1B\xB7 \xB7D\0\0\0\0\0\0\xE0\xBF\xA2\xA0D\0\0\0\0\0\0N@\xA3\xA0D\0\0\0\0\0\x008@\xA3 \xB7\xA0!\x7F @ D\0\0\0\0\0\x80@@d\r A\fK\r D\0\0\0\0\0\0\0\0c\r At(\x80\b \xFC A\xFF\xFFq"A\x90pE Aq\x7FA\0 A\xE4\0pA\0G\vr AKqjj\f\v D\0\0\0\0\0\0\0\0c\r D\0\0\0\0\0\0w@d\r \xFC\v! \xB6! \x07\xB6!" \b\xB6!! A\xD0k"A\xEDl A\xD0Kj \xC0Am\xC0j j\xB7D\0\0\0\0\0\0\xF8\xBF\xA0"D\0\0\0\0\xA0\xD5\xE1@\xA3  " \xA0 D\0\0\0\0\0\x008@\xA2 \r  A\bj A8j A0j A(j A j Aj}C\0\0\0\0C\0\0\0\0D\0\0\0\0\0\0\0\0D\0\0\0\0\0\x80V@ +0\xA1D9\x9DR\xA2F\xDF\x91?\xA2"\xB6"%\xBB"D\0\0\0\0\0\\\x95@\xA2 D\0\0\0\0\0\0\x90\xB6c\x1B +" \xA2\xA3\xB6 D7\xE0\xF3\xC3\b\xE1\x81?c\x1B"C\0\0\0\0^E\r\0  ! \x95" C\x9A\x99Y?  \xBBD333333\xEB?c\x1B" \x94!!C\0\0\0\0  C\0\0\0\0^E\r\0  \xBB"Dq=\n\xD7\xA3p\xF5\xBF\xA2D\0\0\0\0\0\0\b@\xA0Dffffff\xFA\xBF \xA3\xA0"\xB6"Cfff?C\0\0\0\0Cfff? \xBBD\xCD\xCC\xCC\xCC\xCC\xCC\xEC?c"\x1B D\0\0\0\0\0\0\x906d"\x1B" \x1B  \x1B\v!# \n\xB6! 	\xB6!  \v\xB6!$  "8\0 C\0\0\0@[\r D\0\0\0\0\0\0\x906dE\r !C\0@gD`E\rA\0\f\v A\x80\xF8\xF0\xB0|6\0 A\x80\xF8\xF0\xB0|6\0 A\x80\xF8\xF0\xB0|6\0 A\x80\xF8\xF0\xB0|6\0 E\r\f\vA !C\0\xC0(D`\r\0AA !C\0\0/C`\x1B\v!A \x07D\0\0\0\xF0\xFF\xFF@f\rA \x07D\0\0\0\xF0\xFF\xFF@f\rA \x07D\0\0\0\xF0\xFF\xFF\x07@f\r \x07D\0\0\0\xF0\xFF\xFF\xFF?f\f\vAA \fD\0\0\0\0\0\0\x90\xB6f\x1B!A \x07D\0\0\0\xF0\xFF\xFF@f\r\0 \x07D\0\0\0\xF0\xFF\xFF\xFF?f\v! D\0\0\0\0\0\0\0@ \xBB\xA3 At Atr(\x80	AtA\xC0\bA\xE0\b \x1BjAk*\0\xBB "\xBB\xA2\xB6"C\xB8> \xBBD\xA4p=\n\xD7\xA3\xC0?d\x1B""8\0\v  \xBBD{\xAEG\xE1z\x84?\xA2\xB6  \xBB"\vDfffffq@\xA0\xB6"\xBB"Dfffffq\xC0\xA0 D\xD7\xA3p=\n@\xC0\xA0\xA3\xB6\xBBD\x8D\x97n\x83\x801@\xA2D\xC2\x86\xA7W\xCAr@\xA2\xB6\xBBD\xAA\xF1\xD2Mb\xF0?\xA2\xB6\x94"8\b \xBB"D\xE7\xFB\xA9\xF1\xD2M\xC2?!\x07  D\0\0\0\0\0\0@"D+\x87\xD9\xCE\xF7\xEF?\xA2  \x07Dffffff\xE2?\xA2\xB6\xBB\xA2\xA0D\0\0\0\0\0\0\xE0?\xA2"\x079 | D\xD5HX\xD3\x8B@\xA3"\xBDB0\x88\xA7! \xBD"&B\x80\x80\x80\x80\x80\x80\x80\xF7?}B\xFF\xFF\xFF\xFF\xFF\x9F\xC2X@D\0\0\0\0\0\0\0\0 &B\x80\x80\x80\x80\x80\x80\x80\xF8?Q\r D\0\0\0\0\0\0\xF0\xBF\xA0"  D\0\0\0\0\0\0\xA0A\xA2"\b\xA0 \b\xA1"\b \b\xA2A\xB83+\0"\xA2"\f\xA0"\r   \xA2"	\xA2"\n \n \n \nA\x884+\0\xA2 	A\x804+\0\xA2 A\xF83+\0\xA2A\xF03+\0\xA0\xA0\xA0\xA2 	A\xE83+\0\xA2 A\xE03+\0\xA2A\xD83+\0\xA0\xA0\xA0\xA2 	A\xD03+\0\xA2 A\xC83+\0\xA2A\xC03+\0\xA0\xA0\xA0\xA2  \b\xA1 \xA2  \b\xA0\xA2 \f  \r\xA1\xA0\xA0\xA0\xA0\f\v@ A\xF0\xFFkA\x9F\x80~M@ D\0\0\0\0\0\0\0\0a@D\0\0\0\0\0\0\xF0\xBFD\0\0\0\0\0\0\0\0\xA3\f\v &B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0Q\r A\xF0\xFFqA\xF0\xFFG A\xFF\xFFMqE@ \f\v D\0\0\0\0\0\x000C\xA2\xBDB\x80\x80\x80\x80\x80\x80\x80\xA0}!&\v &B\x80\x80\x80\x80\x80\x80\x80\xF3?}"\'B4\x87\xB9"	A\x803+\0\xA2 \'B-\x88\xA7A\xFF\0qAt"+\x984\xA0"\n +\x904 & \'B\x80\x80\x80\x80\x80\x80\x80x\x83}\xBF +\x90D\xA1 +\x98D\xA1\xA2"\xA0"   \xA2"\b\xA2 \b A\xB03+\0\xA2A\xA83+\0\xA0\xA2 A\xA03+\0\xA2A\x983+\0\xA0\xA0\xA2 \bA\x903+\0\xA2 	A\x883+\0\xA2  \n \xA1\xA0\xA0\xA0\xA0\xA0!\v \v\xB6\xBB"D\xD7\xA3p=\nn@\xA2D\x8D\x97n\x83\x801@ \xA1\xA3Dfffffq@\xA0\xB68\f !\xBBDQ\xDC\x7F\x80\xA0\xEA|>\xA3Dffffff\xEE?\xA2D\0\0\0\0\0\0\xF0?  \xA0\xA3D\0\0\0\0\0\0\xF0\xBF\xA0 #\xBB\xA2D\0\0\0\0\0\0\xF0?\xA0D\xCD\xCC\xCC\xCC\xCC\xCC\xDC?\xA0\xA2! "\xBB"D\xA4p=\n\xD7\xA3\xC0? D\xA4p=\n\xD7\xA3\xC0?d\x1B!\n $\xBBD\0\0\0\0\0\0Y@\xA2!	A\0! !@@  \x07  \x92C\0\0\0?\x94" \xBB"D\xB8\x85\xEBQ\xF8<@\xA2\x9FDt\xB8\xAA1Gd\xC6>\xA2  C\0\0\xC2B\x95\xBBD333333\x07\xC0\xA0D\x9A\x99\x99\x99\x99\x99\xD9\xBF\xA3D\x9C\xC4 \xB0rh\xA1?\xA2D\xF8S\xE3\xA5\x9B\xC4\xF0?\xA0\xB6C\xB2RQA\x94\xBB\xA3\xB6\xBB"D\xE0\rs\xCA\xFDH\x95@\xA2\xB6 \n 	 D2\xF9<\xEE\xF8\xEFq@\xA2\xA3\xB6\xBB\xA2D\0\0\0 u\xAA?\xA2 \xA3\xB6\xBB\x9FD333333\xE3?\xA2D\x8Dv\\\x93\xE6\xEC?\xA2D\0\0\0\0\0\0\0@\xA0\xB6\x94C\xA9P\xBD\x95\xBBDQ\xDC\x7F\x80\xA0\xEAl>\xA3  \x93\xBB\xA2\xA0\xA0D\0\0\0\0\0\0\xD0?\xB6" \xBB!   \x93\x8B\xBB"D{\xAEG\xE1z\x94?c\r\0 \xBBD\xCD\xCC\xCC\xCC\xCC\xCC\xEC?\xA2 D\x9A\x99\x99\x99\x99\x99\xB9?\xA2\xA0\xB6! A1I! Aj! \r\v\v  Dfffffq\xC0\xA0\xB6C\0<\xC6 D{\xAEG\xE1z\x94?c\x1B8\0   $ " ! # %A A\bj"8\0 @   $ " ! # %A\0 A\bj8\0 *\0!\v  \vD\x9A\x99\x99\x99\x99\x99\xB9?\xA2 *\0\xBBD\x9A\x99\x99\x99\x99\x99\xC9?\xA2\xA0 \xBBDffffff\xE6?\xA2\xA0\xB68\0 *\0C\0<\xC6[@ !\f\v ! *\0C\0<\xC6[\r\0A\0\f\v A\x80\xF8\xF0\xB0|6\0\vA\x7F\v! A@k$\0 6\0 Aj" G\r\0\v\v \v\x89\x7F}	|~A!\r@ AK\r\0 E@A\0\v \0E\r\0 E\r\0A\0!\r@ \0 \nA\xE8\0lj"+P!  \nAlj"\bA\x80\xF8\xF0\xB0|6 \b \xB68 \b (\0! (!\x07 (\b! (\f! (! (! (! + !  +(! +0! +8! +@!# +H!! +P!" +X!$ +`!% (!A\0!\v#\0A@j"$\0  \xB684 B\x007  "\xB6"8  \xB6"8\f  #\xB6\xBB""Dfffffq@\xA0"\xB6"\x1B8\b B\x007 B\x007$ A\x006, \bAj"A\x80\xF8\xF0\xB0|6\0 \bA\fj"A\x80\xF8\xF0\xB0|6\0 \bA\bj"A\x80\xF8\xF0\xB0|6\0 \bAj"	A\x80\xF8\xF0\xB0|6\0  \xB6!A\0 \bAj \x1B"\f@ \fA\x80\xF8\xF0\xB0|6\0\vA\x7F!\b@ \xBCA\xFF\xFF\xFF\xFF\x07qA\xFF\xFF\xFF\xFB\x07K\r\0 \x8BC\0\0\xB4B^\r\0 \xB6"\xBCA\xFF\xFF\xFF\xFF\x07qA\xFF\xFF\xFF\xFB\x07K\r\0 \x8BC\0\x004C^\r\0 A\xB4kA\xEA~I\r\0 \x07A\fK\r\0 AK\r\0 A;K\r\0 A\0H\r\0@\x7F@ \x07E@A\xED Aq\r A\xFF\xFFq"\x07A\xE4\0pE\rA\xEE\f\v \x07AtA\xBC\nj(\0!@ \x07AG\r\0 Aq\r\0A!\v A\xFF\xFFq"A\xE4\0p\r\0 A\x90pE!\v\v A\0L\r  \v jJ\r A\0L\x7FA\x7F \x07AtA\x80\bj(\0  Aq\x7FA\0 A\xE4\0pA\0G\v A\x90pEr \x07AJqjj\v!\f\vA\xEDA\xEE \x07A\x90p\x1B\v!\x07 A\0L\r  \x07K\r\v A\xEDl Ak"Avj A\xFF\xFFq"A\xE4\0nk A\x90nj jA\xEEk\xAC A<l\xAD \xAD \xAC}B\x90~| \xADBb~|"& &B\x80\xA3\x7F"\'B\x80\xA3~}"&B?\x87 \'||"\'B\xB1\xB9+}B\x82\xACV\r\0 A4j!\x07#\0A0k"$\0 \'B\x87\xC8,}\xB9D\0\0\0\0\0\0\xE0\xBF\xA0"D\0\0\0\0\xA0\xD5\xE1@\xA3  &B\x80\xA3| & &B\0S\x1B\xBAD\0\0\0\0\0 \xAC@\xA3"D\0\0\0\0\0\x008@\xA3\xA0  \xBB \xBB A(j A j Aj Aj A\bj D\0\0\0\0\0\x80V@ +\xA1D9\x9DR\xA2F\xDF\x91?\xA2! +\0!  \xB6"8< }C\0\0\0\0C\0\0\0\0D\0\0\0\0\0\0\0\0 \xBB" D\0\0\0\0\0\\\x95@\xA2 D\0\0\0\0\0\0\x90\xB6c\x1B  \xA2\xA3\xB6  D7\xE0\xF3\xC3\b\xE1\x81?c\x1B"C\0\0\0\0^E\r\0 \x07  \x07*\0 \x95"C\x9A\x99Y? \xBBD333333\xEB?c\x1B"\x948\0C\0\0\0\0 C\0\0\0\0^E\r\0 \xBB"Dq=\n\xD7\xA3p\xF5\xBF\xA2D\0\0\0\0\0\0\b@\xA0Dffffff\xFA\xBF \xA3\xA0"\xB6"Cfff?C\0\0\0\0Cfff? \xBBD\xCD\xCC\xCC\xCC\xCC\xCC\xEC?c"\x1B D\0\0\0\0\0\0\x906d"\x07\x1B" \x07\x1B  \x1B\v88 A0j$\0 $\xB6"C\0\0\0@\\@ D\0\0\0\0\0\0\0@ \xBB\xA3\x7F *4! %\xB6!@ *<C\0\0\0\0^"\r\0 C\0\0\0@`E\r\0 C\0\0 @]E\r\0AA C\0\0\0\0`\x1B\f\v\x7F @\x7FA\0 C\0@gD`\r\0A C\0\xC0(D`\r\0AA C\0\0/C`\x1B\v!A C\0\0\xC0@`\rA C\0\0\xA0@`\rA C\0\0@@`\r C\0\0\0@`\f\vAA C\0\0\0\0`\x1B!A C\0\0 @`\r\0 C\0\0\0@`\vAt Atr(\x80	\vAtA\xC0\bA\xE0\b \x1BjAk*\0\xBB \xBB\xA2\xB6"C\xB8> \xBBD\xA4p=\n\xD7\xA3\xC0?d\x1B"8\v 	 8\0 D\0\0\0\0\0\0\x906dE\r\0 \x1BC\0\0\x80\x7F] \x1BC\0\0\x80\x7F^rE\r\0 \xBC"A\xFF\xFF\xFF\xFF\x07q"	E A\0H" 	AkA\xFF\xFF\xFFIqr 	A\x80\x80\x80\xFC\x07Fr 	A\x80\x80\x80\xFC\x07Jr 	A\x80\x80\x80kA\x80\x80\x80\xF8\x07I qr\r\0 !D\0\0\0\0\0Y@eE\r\0 !D\0\0\0\0\0\0\x90\xB6fE\r\0 \xBCA\xFF\xFF\xFF\xFF\x07qA\x80\x80\x80\xFC\x07O\r\0C\0\0\0\0! !\xB6"C\0\0\0\0\\@ \x1B \xBBD{\xAEG\xE1z\x84?\xA2\xB6\x94!\v  8  \x1B\xBB" \xA2" \xA2" \xBBD\xE7\xFB\xA9\xF1\xD2M\xC2?Dffffff\xE2?\xA2\xB6\xBB\xA2 D+\x87\xD9\xCE\xF7\xEF?\xA2\xA0D\0\0\0\0\0\0\xE0?\xA29  *4\xBBD\0\0\0\0\0\0\xE0?\xA2Dffffff\xEE?\xA2 *8"C\0\0\0\0\\|D\0\0\0\0\0\0\xF0? *<\xBB" \xA0\xA3D\0\0\0\0\0\0\xF0\xBF\xA0 \xBB\xA2D\0\0\0\0\0\0\xF0?\xA0D\xCD\xCC\xCC\xCC\xCC\xCC\xDC?\xA0D333333\xF7?\v\xA29  A A\bj D\x8D\xED\xB5\xA0\xF7\xC6\xB0>\x07"8\0 * *\f]@ *8"\xBB!D\0\0\0\0\0\0\0\0! C\0\0\0\0\\@ *<\xBB\f% \xA2D-DT\xFB!	@\xA3!\v A6( D\0\0\0\0\0\0\xF0? \xA1 \xA0Di4\x8DF\xA3\xB1?\xA0D\xCD\xCC\xCC\xCC\xCC\xCC\xDC?\xA0 *4\xBBD333333\xE3?\xA2\xA29  A A\bj *\b\xBBD\0\0\0`\n@@"D\0\0\0`\n@@\x078\0 \f@ A\x006( \fA A\bj D\0\0\0`\n@@\x078\0\v *\0!\v C\0<\xC6[\r\0 *\0"C\0<\xC6[\r\0  "D\x9A\x99\x99\x99\x99\x99\xB9?\xA2 \xBBD\x9A\x99\x99\x99\x99\x99\xC9?\xA2\xA0 \xBBDffffff\xE6?\xA2\xA0\xB68\0A\0!\b\v A@k$\0 \b6\0 \nAj"\n G\r\0\v\v \r\v\xAB|~\x7F \0\xBD"B \x88\xA7A\xFF\xFF\xFF\xFF\x07q"A\x80\x80\xC0\xFFO@ \xA7 A\x80\x80\xC0\xFFkrE@D\0\0\0\0\0\0\0\0D-DT\xFB!	@ B\0Y\x1B\vD\0\0\0\0\0\0\0\0 \0 \0\xA1\xA3\v| A\xFF\xFF\xFF\xFEM@D-DT\xFB!\xF9? A\x81\x80\x80\xE3I\rD\x07\\3&\xA6\x91< \0 \0 \0\xA2\r\xA2\xA1 \0\xA1D-DT\xFB!\xF9?\xA0\v B\0S@D-DT\xFB!\xF9? \0D\0\0\0\0\0\0\xF0?\xA0D\0\0\0\0\0\0\xE0?\xA2"\0\x9F"  \0\r\xA2D\x07\\3&\xA6\x91\xBC\xA0\xA0\xA1"\0 \0\xA0\vD\0\0\0\0\0\0\xF0? \0\xA1D\0\0\0\0\0\0\xE0?\xA2"\x9F" \r\xA2  \xBDB\x80\x80\x80\x80p\x83\xBF"\0 \0\xA2\xA1  \0\xA0\xA3\xA0 \0\xA0"\0 \0\xA0\v\v\x8D\0 \0 \0 \0 \0 \0 \0D	\xF7\xFD\r\xE1=?\xA2D\x88\xB2u\xE0\xEFI?\xA0\xA2D;\x8Fh\xB5(\x82\xA4\xBF\xA0\xA2DUD\x88U\xC1\xC9?\xA0\xA2D}o\xEB\xD6\xD4\xBF\xA0\xA2DUUUUUU\xC5?\xA0\xA2 \0 \0 \0 \0D\x82\x92.\xB1\xC5\xB8\xB3?\xA2DY\x8D\x1Bl\xE6\xBF\xA0\xA2D\xC8\x8AY\x9C\xE5*\0@\xA0\xA2DK-\x8A\':\xC0\xA0\xA2D\0\0\0\0\0\0\xF0?\xA0\xA3\v\xB7\x7F|~ \0\xBD"B \x88\xA7A\xFF\xFF\xFF\xFF\x07q"A\x80\x80\xC0\xFFO@ \xA7 A\x80\x80\xC0\xFFkrE@ \0D-DT\xFB!\xF9?\xA2D\0\0\0\0\0\0p8\xA0\vD\0\0\0\0\0\0\0\0 \0 \0\xA1\xA3\v@ A\xFF\xFF\xFF\xFEM@ A\x80\x80@jA\x80\x80\x80\xF2I\r \0 \0 \0\xA2\r\xA2 \0\xA0\vD\0\0\0\0\0\0\xF0? \0\x99\xA1D\0\0\0\0\0\0\xE0?\xA2"\x9F!\0 \r!| A\xB3\xE6\xBC\xFFO@D-DT\xFB!\xF9? \0 \xA2 \0\xA0"\0 \0\xA0D\x07\\3&\xA6\x91\xBC\xA0\xA1\f\vD-DT\xFB!\xE9? \0\xBDB\x80\x80\x80\x80p\x83\xBF" \xA0\xA1 \0 \0\xA0 \xA2D\x07\\3&\xA6\x91<   \xA2\xA1 \0 \xA0\xA3"\0 \0\xA0\xA1\xA1\xA1D-DT\xFB!\xE9?\xA0\v"\0\x9A \0 B\0S\x1B!\0\v \0\v\xF6|\x7F~ \0\xBD"B \x88\xA7A\xFF\xFF\xFF\xFF\x07q"A\x80\x80\xC0\xA0O@ \0D-DT\xFB!\xF9? \0\xA6 \0\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0V\x1B\v@\x7F A\xFF\xFF\xEF\xFEM@A\x7F A\x80\x80\x80\xF2O\r\f\v \0\x99!\0 A\xFF\xFF\xCB\xFFM@ A\xFF\xFF\x97\xFFM@ \0 \0\xA0D\0\0\0\0\0\0\xF0\xBF\xA0 \0D\0\0\0\0\0\0\0@\xA0\xA3!\0A\0\f\v \0D\0\0\0\0\0\0\xF0\xBF\xA0 \0D\0\0\0\0\0\0\xF0?\xA0\xA3!\0A\f\v A\xFF\xFF\x8D\x80M@ \0D\0\0\0\0\0\0\xF8\xBF\xA0 \0D\0\0\0\0\0\0\xF8?\xA2D\0\0\0\0\0\0\xF0?\xA0\xA3!\0A\f\vD\0\0\0\0\0\0\xF0\xBF \0\xA3!\0A\v! \0 \0\xA2" \xA2"    D/lj,D\xB4\xA2\xBF\xA2D\x9A\xFD\xDER-\xDE\xAD\xBF\xA0\xA2Dm\x9At\xAF\xF2\xB0\xB3\xBF\xA0\xA2Dq#\xFE\xC6q\xBC\xBF\xA0\xA2D\xC4\xEB\x98\x99\x99\x99\xC9\xBF\xA0\xA2!      D\xDA"\xE3:\xAD\x90?\xA2D\xEB\rv$K{\xA9?\xA0\xA2DQ=\xD0\xA0f\r\xB1?\xA0\xA2Dn L\xC5\xCDE\xB7?\xA0\xA2D\xFF\x83\0\x92$I\xC2?\xA0\xA2D\rUUUUU\xD5?\xA0\xA2! A\xFF\xFF\xEF\xFEM@ \0 \0  \xA0\xA2\xA1\v At"+\xF0\n \0  \xA0\xA2 +\x90\v\xA1 \0\xA1\xA1"\0\x9A \0 B\0S\x1B!\0\v \0\v\xA4\x7F~@ \xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0X@ \0\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x81\x80\x80\x80\x80\x80\x80\xF8\xFF\0T\r\v \0 \xA0\v \xBD"\x07B \x88\xA7"A\x80\x80\xC0\xFFk \x07\xA7"rE@ \0\v AvAq" \0\xBD"\x07B?\x88\xA7r!@ \x07B \x88\xA7A\xFF\xFF\xFF\xFF\x07q" \x07\xA7rE@@@ Ak\0\vD-DT\xFB!	@\vD-DT\xFB!	\xC0\v A\xFF\xFF\xFF\xFF\x07q" rE@D-DT\xFB!\xF9? \0\xA6\v@ A\x80\x80\xC0\xFF\x07F@ A\x80\x80\xC0\xFF\x07G\r At+\xB0\v\v A\x80\x80\xC0\xFF\x07G A\x80\x80\x80 j OqE@D-DT\xFB!\xF9? \0\xA6\v| @D\0\0\0\0\0\0\0\0 A\x80\x80\x80 j I\r\v \0 \xA3\x99\v!\0@@@ Ak\0\v \0\x9A\vD-DT\xFB!	@ \0D\x07\\3&\xA6\xA1\xBC\xA0\xA1\v \0D\x07\\3&\xA6\xA1\xBC\xA0D-DT\xFB!	\xC0\xA0\v At+\xD0\v!\0\v \0\v\x92|D\0\0\0\0\0\0\xF0? \0 \0\xA2"D\0\0\0\0\0\0\xE0?\xA2"\xA1"D\0\0\0\0\0\0\xF0? \xA1 \xA1    D\x90\xCB\xA0\xFA>\xA2DwQ\xC1l\xC1V\xBF\xA0\xA2DLUUUUU\xA5?\xA0\xA2  \xA2" \xA2  D\xD48\x88\xBE\xE9\xFA\xA8\xBD\xA2D\xC4\xB1\xB4\xBD\x9E\xEE!>\xA0\xA2D\xADR\x9C\x80O~\x92\xBE\xA0\xA2\xA0\xA2 \0 \xA2\xA1\xA0\xA0\v\xEC\x7F|~#\0A0k"\b$\0@@@ \0\xBD"B \x88\xA7"A\xFF\xFF\xFF\xFF\x07q"A\xFA\xD4\xBD\x80M@ A\xFF\xFF?qA\xFB\xC3$F\r A\xFC\xB2\x8B\x80M@ B\0Y@  \0D\0\0@T\xFB!\xF9\xBF\xA0"\0D1cba\xB4\xD0\xBD\xA0"9\0  \0 \xA1D1cba\xB4\xD0\xBD\xA09\bA!\f\v  \0D\0\0@T\xFB!\xF9?\xA0"\0D1cba\xB4\xD0=\xA0"9\0  \0 \xA1D1cba\xB4\xD0=\xA09\bA\x7F!\f\v B\0Y@  \0D\0\0@T\xFB!	\xC0\xA0"\0D1cba\xB4\xE0\xBD\xA0"9\0  \0 \xA1D1cba\xB4\xE0\xBD\xA09\bA!\f\v  \0D\0\0@T\xFB!	@\xA0"\0D1cba\xB4\xE0=\xA0"9\0  \0 \xA1D1cba\xB4\xE0=\xA09\bA~!\f\v A\xBB\x8C\xF1\x80M@ A\xBC\xFB\xD7\x80M@ A\xFC\xB2\xCB\x80F\r B\0Y@  \0D\0\x000\x7F|\xD9\xC0\xA0"\0D\xCA\x94\x93\xA7\x91\xE9\xBD\xA0"9\0  \0 \xA1D\xCA\x94\x93\xA7\x91\xE9\xBD\xA09\bA!\f\v  \0D\0\x000\x7F|\xD9@\xA0"\0D\xCA\x94\x93\xA7\x91\xE9=\xA0"9\0  \0 \xA1D\xCA\x94\x93\xA7\x91\xE9=\xA09\bA}!\f\v A\xFB\xC3\xE4\x80F\r B\0Y@  \0D\0\0@T\xFB!\xC0\xA0"\0D1cba\xB4\xF0\xBD\xA0"9\0  \0 \xA1D1cba\xB4\xF0\xBD\xA09\bA!\f\v  \0D\0\0@T\xFB!@\xA0"\0D1cba\xB4\xF0=\xA0"9\0  \0 \xA1D1cba\xB4\xF0=\xA09\bA|!\f\v A\xFA\xC3\xE4\x89K\r\v \0D\x83\xC8\xC9m0_\xE4?\xA2D\0\0\0\0\0\x008C\xA0D\0\0\0\0\0\x008\xC3\xA0"\xFC!@ \0 D\0\0@T\xFB!\xF9\xBF\xA2\xA0" D1cba\xB4\xD0=\xA2"\xA1"D-DT\xFB!\xE9\xBFc@ Ak! D\0\0\0\0\0\0\xF0\xBF\xA0"D1cba\xB4\xD0=\xA2! \0 D\0\0@T\xFB!\xF9\xBF\xA2\xA0!\f\v D-DT\xFB!\xE9?dE\r\0 Aj! D\0\0\0\0\0\0\xF0?\xA0"D1cba\xB4\xD0=\xA2! \0 D\0\0@T\xFB!\xF9\xBF\xA2\xA0!\v   \xA1"\x009\0@ Av" \0\xBDB4\x88\xA7A\xFFqkAH\r\0   D\0\0`a\xB4\xD0=\xA2"\0\xA1" Dsp.\x8A\xA3;\xA2  \xA1 \0\xA1\xA1"\xA1"\x009\0  \0\xBDB4\x88\xA7A\xFFqkA2H@ !\f\v   D\0\0\0.\x8A\xA3;\xA2"\0\xA1" D\xC1I %\x9A\x83{9\xA2  \xA1 \0\xA1\xA1"\xA1"\x009\0\v   \0\xA1 \xA19\b\f\v A\x80\x80\xC0\xFF\x07O@  \0 \0\xA1"\x009\0  \x009\bA\0!\f\v \bAjA\br! B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\x07\x83B\x80\x80\x80\x80\x80\x80\x80\xB0\xC1\0\x84\xBF!\0 \bAj!A!@  \0\xFC\xB7"9\0 \0 \xA1D\0\0\0\0\0\0pA\xA2!\0 Aq!\x07A\0! ! \x07\r\0\v \b \x009 A!@ "Ak! \bAj Atj+\0D\0\0\0\0\0\0\0\0a\r\0\v \bAj!#\0A\xB0k"$\0 AvA\x96\bk" AkAm"A\0 A\0J\x1B"\nAhlj!\rA\xF4\v(\0"	 Aj"Ak"jA\0N@  	j! \n k!A\0!@ A\xC0j Atj A\0H|D\0\0\0\0\0\0\0\0 At(\x80\f\xB7\v9\0 Aj! Aj" G\r\0\v\v \rAk!\vA\0! 	A\0 	A\0J\x1B!\x07 A\0L!\f@@ \f@D\0\0\0\0\0\0\0\0!\0\f\v  j!A\0!D\0\0\0\0\0\0\0\0!\0@  Atj+\0 A\xC0j  kAtj+\0\xA2 \0\xA0!\0 Aj" G\r\0\v\v  Atj \x009\0  \x07F! Aj! E\r\0\vA/ \rk!A0 \rk! \nAtA\x80\fj!\f \rAk! 	!@@  Atj+\0!\0A\0! ! A\0J@@ A\xE0j Atj \0D\0\0\0\0\0\0p>\xA2\xFC\xB7"D\0\0\0\0\0\0p\xC1\xA2 \0\xA0\xFC6\0  AtjA\bk+\0 \xA0!\0 Ak! Aj" G\r\0\v\v \0 \v""\0 \0D\0\0\0\0\0\0\xC0?\xA2\x9CD\0\0\0\0\0\0 \xC0\xA2\xA0"\0 \0\xFC"\n\xB7\xA1!\0@@@\x7F \vA\0L"E@ At jA\xDCj" (\0"  u" tk"6\0  \nj!\n  u\f\v \v\r At j(\xDCAu\v"A\0L\r\f\vA! \0D\0\0\0\0\0\0\xE0?f\r\0A\0!\f\vA\0!A\0!\x07A! A\0J@@ A\xE0j Atj"(\0!\x7F@  \x07\x7FA\xFF\xFF\xFF\x07 E\rA\x80\x80\x80\b\v k6\0A!\x07A\0\f\vA\0!\x07A\v! Aj" G\r\0\v\v@ \r\0A\xFF\xFF\xFF!@@ \0\vA\xFF\xFF\xFF!\v At jA\xDCj"\x07 \x07(\0 q6\0\v \nAj!\n AG\r\0D\0\0\0\0\0\0\xF0? \0\xA1!\0A! \r\0 \0D\0\0\0\0\0\0\xF0? \v"\xA1!\0\v \0D\0\0\0\0\0\0\0\0a@A\0!@ " 	L\r\0@ A\xE0j Ak"Atj(\0 r!  	J\r\0\v E\r\0@ \vAk!\v A\xE0j Ak"Atj(\0E\r\0\v\f\vA!@ "Aj! A\xE0j 	 kAtj(\0E\r\0\v  j!\x07@ A\xC0j  j"Atj \f Aj"Atj(\0\xB79\0A\0!D\0\0\0\0\0\0\0\0!\0 A\0J@@  Atj+\0 A\xC0j  kAtj+\0\xA2 \0\xA0!\0 Aj" G\r\0\v\v  Atj \x009\0  \x07H\r\0\v \x07!\f\v\v@ \0A \rk""\0D\0\0\0\0\0\0pAf@ A\xE0j Atj \0D\0\0\0\0\0\0p>\xA2\xFC"\xB7D\0\0\0\0\0\0p\xC1\xA2 \0\xA0\xFC6\0 Aj! \r!\v\f\v \0\xFC!\v A\xE0j Atj 6\0\vD\0\0\0\0\0\0\xF0? \v"!\0 A\0N@ !@  "Atj \0 A\xE0j Atj(\0\xB7\xA29\0 Ak! \0D\0\0\0\0\0\0p>\xA2!\0 \r\0\vA\0!\x07 !\f@ 	 \x07 \x07 	J\x1B!  \fk!  \fAtj!A\0!D\0\0\0\0\0\0\0\0!\0@ "At"+\xD0!  j+\0\xA2 \0\xA0!\0 Aj!  G\r\0\v A\xA0j Atj \x009\0 \fAk!\f  \x07G! \x07Aj!\x07 \r\0\v\vD\0\0\0\0\0\0\0\0!\0 A\0N@ !@ "Ak! \0 A\xA0j Atj+\0\xA0!\0 \r\0\v\v \b \0\x9A \0 \x1B9\0 +\xA0 \0\xA1!\0A! A\0J@@ "Aj! \0 A\xA0j Atj+\0\xA0!\0  G\r\0\v\v \b \0\x9A \0 \x1B9\b A\xB0j$\0 \nA\x07q! \b+\0!\0 B\0S@  \0\x9A9\0  \b+\b\x9A9\bA\0 k!\f\v  \x009\0  \b+\b9\b\v \bA0j$\0 \v\x99| \0 \0\xA2"  \xA2\xA2 D|\xD5\xCFZ:\xD9\xE5=\xA2D\xEB\x9C+\x8A\xE6\xE5Z\xBE\xA0\xA2  D}\xFE\xB1W\xE3\xC7>\xA2D\xD5a\xC1\xA0*\xBF\xA0\xA2D\xA6\xF8\x81?\xA0\xA0! \0 \xA2! E@   \xA2DIUUUUU\xC5\xBF\xA0\xA2 \0\xA0\v \0  D\0\0\0\0\0\0\xE0?\xA2  \xA2\xA1\xA2 \xA1 DIUUUUU\xC5?\xA2\xA0\xA1\v\xC0|\x7F#\0Ak"$\0| \0\xBDB \x88\xA7A\xFF\xFF\xFF\xFF\x07q"A\xFB\xC3\xA4\xFFM@D\0\0\0\0\0\0\xF0? A\x9E\xC1\x9A\xF2I\r \0D\0\0\0\0\0\0\0\0\f\v \0 \0\xA1 A\x80\x80\xC0\xFF\x07O\r\0 \0 ! +\b!\0 +\0!@@@@ AqAk\0\v  \0\f\v  \0A\x9A\f\v  \0\x9A\f\v  \0A\v! Aj$\0 \v\0  \x9A  \0\x1B\xA2\v\x7F#\0Ak" \x009\b +\b\v\0 \0D\0\0\0\0\0\0\0\v\0 \0D\0\0\0\0\0\0\0p\v\x9A|\x7F~|@ \0A\xFFq"D\0\0\0\0\0\0\x90<"kD\0\0\0\0\0\0\x80@ kI@ !\f\v  I@ \0D\0\0\0\0\0\0\xF0?\xA0\vA\0!D\0\0\0\0\0\0\x90@ K\r\0D\0\0\0\0\0\0\0\0 \0\xBD"B\x80\x80\x80\x80\x80\x80\x80xQ\rD\0\0\0\0\0\0\xF0\x7F M@ \0D\0\0\0\0\0\0\xF0?\xA0\v B\0S@A\0\vA\0\v \0A\x90"+\0\xA2A\x98"+\0"\xA0" \xA1"A\xA8"+\0\xA2 A\xA0"+\0\xA2 \0\xA0\xA0"\0 \0\xA2" \xA2 \0A\xC8"+\0\xA2A\xC0"+\0\xA0\xA2  \0A\xB8"+\0\xA2A\xB0"+\0\xA0\xA2 \xBD"\xA7AtA\xF0q"+\x80# \0\xA0\xA0\xA0!\0 )\x88# B-\x86|!\x07 E@| B\x80\x80\x80\x80\b\x83P@ \x07B\x80\x80\x80\x80\x80\x80\x80\x88?}\xBF" \0\xA2 \xA0D\0\0\0\0\0\0\0\x7F\xA2\f\v \x07B\x80\x80\x80\x80\x80\x80\x80\xF0?|\xBF" \0\xA2" \xA0"\0D\0\0\0\0\0\0\xF0?c|#\0Ak"B\x80\x80\x80\x80\x80\x80\x80\b7\b +\bD\0\0\0\0\0\0\0\xA2\x1BD\0\0\0\0\0\0\0\0 \0D\0\0\0\0\0\0\xF0?\xA0"   \0\xA1\xA0 \0D\0\0\0\0\0\0\xF0? \xA1\xA0\xA0\xA0D\0\0\0\0\0\0\xF0\xBF\xA0"\0 \0D\0\0\0\0\0\0\0\0a\x1B \0\vD\0\0\0\0\0\0\0\xA2\v\v \x07\xBF" \0\xA2 \xA0\v\v	\0 \0\xBDB4\x88\xA7\v\f\0#\0Ak \x009\b\vF\0 \0\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0X| \0 \0 \xA5 \xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0V\x1B \v\v\f\0 \0 \0\xA1"\0 \0\xA3\v\xC2~\x7F \0\xBD"B4\x88\xA7A\xFFq"A\xFF\x07k!@ A\xB3\bO@  \x009\0 A\x80\bF B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\x07\x83B\0Rq\r B\x80\x80\x80\x80\x80\x80\x80\x80\x80\x7F\x83\xBF\v A\xFE\x07M@  B\x80\x80\x80\x80\x80\x80\x80\x80\x80\x7F\x837\0 \0\v  \xAD"\x86B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\x07\x83P@  \x009\0 B\x80\x80\x80\x80\x80\x80\x80\x80\x80\x7F\x83\xBF\v B\x80\x80\x80\x80\x80\x80\x80x \x87 \x83"7\0 \0 \xBF\xA1!\0\v \0\v\xBE\n|~\x7F#\0Ak"\r$\0 \0!\n \xBD!\b \0\xBD!\x07@@ "\vA\xFFq"A\xBE\bk"A\xFF~K \nA\xFFkA\x82pOq\r\0 \b @D\0\0\0\0\0\0\xF0?! \x07B\x80\x80\x80\x80\x80\x80\x80\xF8?Q\r \bB\x86"	P\r 	B\x81\x80\x80\x80\x80\x80\x80pT \x07B\x86"\x07B\x80\x80\x80\x80\x80\x80\x80pXqE@ \0 \xA0!\f\v \x07B\x80\x80\x80\x80\x80\x80\x80\xF0\xFF\0Q\rD\0\0\0\0\0\0\0\0  \xA2 \bB\0S \x07B\x80\x80\x80\x80\x80\x80\x80\xF0\xFF\0Ts\x1B!\f\v \x07 @ \0 \0\xA2! \x07B\0S@ \x9A  \b!AF\x1B!\v \bB\0Y\rD\0\0\0\0\0\0\xF0? \xA3!\f\v \x07B\0S@ \b!"\fE@ \0!\f\vA\x80\x80A\0 \fAF\x1B!\f \nA\xFFq!\n \0\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83!\x07\v A\xFF~M@D\0\0\0\0\0\0\xF0?! \x07B\x80\x80\x80\x80\x80\x80\x80\xF8?Q\r A\xBD\x07M@  \x9A \x07B\x80\x80\x80\x80\x80\x80\x80\xF8?V\x1BD\0\0\0\0\0\0\xF0?\xA0!\f\v \vA\xFFK \x07B\x80\x80\x80\x80\x80\x80\x80\xF8?VG@A\0!\f\vA\0!\f\v \n\r\0 \0D\0\0\0\0\0\x000C\xA2\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xA0}!\x07\v| \bB\x80\x80\x80@\x83\xBF" \r \x07B\x80\x80\x80\x80\xD0\xAA\xA5\xF3?}"\bB4\x87\xB9"\0A\x98\xD4\0+\0\xA2 \bB-\x88\xA7A\xFF\0qAt"\n+\xF0T\xA0 \x07 \bB\x80\x80\x80\x80\x80\x80\x80x\x83}"\x07B\x80\x80\x80\x80\b|B\x80\x80\x80\x80p\x83\xBF" \n+\xD8T"\xA2D\0\0\0\0\0\0\xF0\xBF\xA0" \x07\xBF \xA1 \xA2"\xA0" \0A\x90\xD4\0+\0\xA2 \n+\xE8T\xA0"\0  \0\xA0"\0\xA1\xA0\xA0  A\xA0\xD4\0+\0"\xA2"  \xA2"\xA0\xA2\xA0  \xA2" \0 \0 \xA0"\xA1\xA0\xA0   \xA2"\0\xA2 \0 \0 A\xD0\xD4\0+\0\xA2A\xC8\xD4\0+\0\xA0\xA2 A\xC0\xD4\0+\0\xA2A\xB8\xD4\0+\0\xA0\xA0\xA2 A\xB0\xD4\0+\0\xA2A\xA8\xD4\0+\0\xA0\xA0\xA2\xA0"   \xA0"\xA1\xA09\b \xBDB\x80\x80\x80@\x83\xBF"\0\xA2!  \xA1 \0\xA2  \r+\b  \0\xA1\xA0\xA2\xA0!\0@ A\xFFq"\vD\0\0\0\0\0\0\x90<"\nkD\0\0\0\0\0\0\x80@ \nkI\r\0 \n \vK@ D\0\0\0\0\0\0\xF0?\xA0"\x9A  \f\x1B\f\vD\0\0\0\0\0\0\x90@ \vK!\nA\0!\v \n\r\0 \xBDB\0S@ \f\f\v \f\f\v \0 A\x90"+\0\xA2A\x98"+\0"\0\xA0" \0\xA1"\0A\xA8"+\0\xA2 \0A\xA0"+\0\xA2 \xA0\xA0\xA0" \xA2"\0 \0\xA2 A\xC8"+\0\xA2A\xC0"+\0\xA0\xA2 \0 A\xB8"+\0\xA2A\xB0"+\0\xA0\xA2 \xBD"\x07\xA7AtA\xF0q"\n+\x80# \xA0\xA0\xA0! \n)\x88# \x07 \f\xAD|B-\x86|!\b \vE@| \x07B\x80\x80\x80\x80\b\x83P@ \bB\x80\x80\x80\x80\x80\x80\x80\x88?}\xBF"\0 \xA2 \0\xA0D\0\0\0\0\0\0\0\x7F\xA2\f\v \bB\x80\x80\x80\x80\x80\x80\x80\xF0?|"\x07\xBF"\0 \xA2" \0\xA0"\x99D\0\0\0\0\0\0\xF0?c|D\0\0\0\0\0\0\0D\0\0\0\0\0\0\0\xA2\x1B \x07B\x80\x80\x80\x80\x80\x80\x80\x80\x80\x7F\x83\xBF D\0\0\0\0\0\0\xF0\xBFD\0\0\0\0\0\0\xF0? D\0\0\0\0\0\0\0\0c\x1B"\xA0"  \0 \xA1\xA0   \xA1\xA0\xA0\xA0 \xA1" D\0\0\0\0\0\0\0\0a\x1B \vD\0\0\0\0\0\0\0\xA2\v\f\v \b\xBF"\0 \xA2 \0\xA0\v!\v \rAj$\0 \v\x1B\0 \0B\x86B\x80\x80\x80\x80\x80\x80\x80|B\x81\x80\x80\x80\x80\x80\x80T\vN\x7F~\x7FA\0 \0B4\x88\xA7A\xFFq"A\xFF\x07I\r\0A A\xB3\bK\r\0A\0BA\xB3\b k\xAD\x86"B} \0\x83B\0R\r\0AA \0 \x83P\x1B\v\v\xA8\0@ A\x80\bN@ \0D\0\0\0\0\0\0\xE0\x7F\xA2!\0 A\xFFI@ A\xFF\x07k!\f\v \0D\0\0\0\0\0\0\xE0\x7F\xA2!\0A\xFD  A\xFDO\x1BA\xFEk!\f\v A\x81xJ\r\0 \0D\0\0\0\0\0\0`\xA2!\0 A\xB8pK@ A\xC9\x07j!\f\v \0D\0\0\0\0\0\0`\xA2!\0A\xF0h  A\xF0hM\x1BA\x92j!\v \0 A\xFF\x07j\xADB4\x86\xBF\xA2\v\xC4\x7F|#\0Ak"$\0@ \0\xBDB \x88\xA7A\xFF\xFF\xFF\xFF\x07q"A\xFB\xC3\xA4\xFFM@ A\x80\x80\xC0\xF2I\r \0D\0\0\0\0\0\0\0\0A\0!\0\f\v A\x80\x80\xC0\xFF\x07O@ \0 \0\xA1!\0\f\v \0 ! +\b!\0 +\0!@@@@ AqAk\0\v  \0A!\0\f\v  \0!\0\f\v  \0A\x9A!\0\f\v  \0\x9A!\0\v Aj$\0 \0\v\x9F|~\x7F \0\xBD"B\x80\x80\x80\x80\x80\xFF\xFF\xFF\xFF\0\x83B\x81\x80\x80\x80\xF0\x84\xE5\xF2?T"E@D-DT\xFB!\xE9? \0\x99\xA1D\x07\\3&\xA6\x81<  \x9A B\0Y"\x07\x1B\xA1\xA0!\0D\0\0\0\0\0\0\0\0!\v \0 \0 \0 \0\xA2"\xA2"DcUUUUU\xD5?\xA2    \xA2"    DsS`\xDB\xCBu\xF3\xBE\xA2D\xA6\x927\xA0\x88~?\xA0\xA2De\xF2\xF2\xD8DC?\xA0\xA2D(V\xC9"mm?\xA0\xA2D7\xD6\x84\xF4d\x96?\xA0\xA2Dz\xFE\xC1?\xA0      D\xD4z\xBFtp*\xFB>\xA2D\xE9\xA7\xF02\xB8?\xA0\xA2Dh\x8D\xF7&0?\xA0\xA2D\x83\xE0\xFE\xC8\xDBW?\xA0\xA2D\x93\x84n\xE9\xE3&\x82?\xA0\xA2D\xFEA\xB3\x1B\xBA\xA1\xAB?\xA0\xA2\xA0\xA2 \xA0\xA2 \xA0\xA0"\xA0! E@A Atk\xB7" \0   \xA2  \xA0\xA3\xA1\xA0" \xA0\xA1" \x9A \x07\x1B\v |D\0\0\0\0\0\0\xF0\xBF \xA3" \xBDB\x80\x80\x80\x80p\x83\xBF"  \xBDB\x80\x80\x80\x80p\x83\xBF" \0\xA1\xA1\xA2  \xA2D\0\0\0\0\0\0\xF0?\xA0\xA0\xA2 \xA0 \v\v\x81\x7F#\0Ak"$\0@ \0\xBDB \x88\xA7A\xFF\xFF\xFF\xFF\x07q"A\xFB\xC3\xA4\xFFM@ A\x80\x80\x80\xF2I\r \0D\0\0\0\0\0\0\0\0A\0$!\0\f\v A\x80\x80\xC0\xFF\x07O@ \0 \0\xA1!\0\f\v \0 ! +\0 +\b Aq$!\0\v Aj$\0 \0\v\0 \0$\0\v\0#\0 \0kApq"\0$\0 \0\v\0#\0\vW\x7F~@ \0\xADB\x07|B\xF8\xFF\xFF\xFF\x83A\xD8\xF4\0(\0"\0\xAD|"B\xFF\xFF\xFF\xFFX@ \xA7"?\0AtM\r \0\r\vA\xDC\xF4\0A06\0A\x7F\vA\xD8\xF4\0 6\0 \0\v\xCF(\v\x7F#\0Ak"\n$\0@@@@@@@@@@ \0A\xF4M@A\xE0\xF4\0(\0"A \0A\vjA\xF8q \0A\vI\x1B"Av"v"\0Aq@@ \0A\x7FsAq j"At"A\x88\xF5\0j"\0 (\x90u"(\b"F@A\xE0\xF4\0 A~ wq6\0\f\v  \x006\f \0 6\b\v A\bj!\0  Ar6  j" (Ar6\f\v\v A\xE8\xF4\0(\0"\bM\r \0@@ \0 tA t"\0A\0 \0krqh"At"A\x88\xF5\0j" (\x90u"\0(\b"F@A\xE0\xF4\0 A~ wq"6\0\f\v  6\f  6\b\v \0 Ar6 \0 j"  k"Ar6 \0 j 6\0 \b@ \bAxqA\x88\xF5\0j!A\xF4\xF4\0(\0!\x7F A \bAvt"qE@A\xE0\xF4\0  r6\0 \f\v (\b\v!  6\b  6\f  6\f  6\b\v \0A\bj!\0A\xF4\xF4\0 6\0A\xE8\xF4\0 6\0\f\v\vA\xE4\xF4\0(\0"\vE\r \vhAt(\x90w"(Axq k! !@@ ("\0E@ ("\0E\r\v \0(Axq k"   K"\x1B! \0  \x1B! \0!\f\v\v (!	  (\f"\0G@ (\b" \x006\f \0 6\b\f\n\v ("\x7F Aj ("E\r Aj\v!@ !\x07 "\0Aj! \0("\r\0 \0Aj! \0("\r\0\v \x07A\x006\0\f	\vA\x7F! \0A\xBF\x7FK\r\0 \0A\vj"Axq!A\xE4\xF4\0(\0"	E\r\0A!\b \0A\xF4\xFF\xFF\x07M@ A& A\bvg"\0kvAq \0AtkA>j!\b\vA\0 k!@@@ \bAt(\x90w"E@A\0!\0\f\vA\0!\0 A \bAvkA\0 \bAG\x1Bt!@@ (Axq k" O\r\0 ! "\r\0A\0! !\0\f\v \0 ("   AvAqj("\x07F\x1B \0 \x1B!\0 At! \x07"\r\0\v\v \0 rE@A\0!A \bt"\0A\0 \0kr 	q"\0E\r \0hAt(\x90w!\0\v \0E\r\v@ \0(Axq k" I!   \x1B! \0  \x1B! \0("\x7F  \0(\v"\0\r\0\v\v E\r\0 A\xE8\xF4\0(\0 kO\r\0 (!\x07  (\f"\0G@ (\b" \x006\f \0 6\b\f\b\v ("\x7F Aj ("E\r Aj\v!@ ! "\0Aj! \0("\r\0 \0Aj! \0("\r\0\v A\x006\0\f\x07\v A\xE8\xF4\0(\0"\0M@A\xF4\xF4\0(\0!@ \0 k"AO@  j" Ar6 \0 j 6\0  Ar6\f\v  \0Ar6 \0 j"\0 \0(Ar6A\0!A\0!\vA\xE8\xF4\0 6\0A\xF4\xF4\0 6\0 A\bj!\0\f	\v A\xEC\xF4\0(\0"I@A\xEC\xF4\0  k"6\0A\xF8\xF4\0A\xF8\xF4\0(\0"\0 j"6\0  Ar6 \0 Ar6 \0A\bj!\0\f	\vA\0!\0 A/j"\b\x7FA\xB8\xF8\0(\0@A\xC0\xF8\0(\0\f\vA\xC4\xF8\0B\x7F7\0A\xBC\xF8\0B\x80\xA0\x80\x80\x80\x807\0A\xB8\xF8\0 \nA\fjApqA\xD8\xAA\xD5\xAAs6\0A\xCC\xF8\0A\x006\0A\x9C\xF8\0A\x006\0A\x80 \v"j"A\0 k"\x07q" M\r\bA\x98\xF8\0(\0"@A\x90\xF8\0(\0" j"	 M\r	  	I\r	\v@A\x9C\xF8\0-\0\0AqE@@@@@A\xF8\xF4\0(\0"@A\xA0\xF8\0!\0@ \0(\0" M@   \0(jI\r\v \0(\b"\0\r\0\v\vA\0)"A\x7FF\r !A\xBC\xF8\0(\0"\0Ak" q@  k  jA\0 \0kqj!\v  O\rA\x98\xF8\0(\0"\0@A\x90\xF8\0(\0" j" M\r \0 I\r\v )"\0 G\r\f\v  k \x07q")" \0(\0 \0(jF\r !\0\v \0A\x7FF\r A0j M@ \0!\f\vA\xC0\xF8\0(\0" \b kjA\0 kq")A\x7FF\r  j! \0!\f\v A\x7FG\r\vA\x9C\xF8\0A\x9C\xF8\0(\0Ar6\0\v )!A\0)!\0 A\x7FF\r \0A\x7FF\r \0 M\r \0 k" A(jM\r\vA\x90\xF8\0A\x90\xF8\0(\0 j"\x006\0A\x94\xF8\0(\0 \0I@A\x94\xF8\0 \x006\0\v@A\xF8\xF4\0(\0"@A\xA0\xF8\0!\0@  \0(\0" \0("jF\r \0(\b"\0\r\0\v\f\vA\xF0\xF4\0(\0"\0A\0 \0 M\x1BE@A\xF0\xF4\0 6\0\vA\0!\0A\xA4\xF8\0 6\0A\xA0\xF8\0 6\0A\x80\xF5\0A\x7F6\0A\x84\xF5\0A\xB8\xF8\0(\x006\0A\xAC\xF8\0A\x006\0@ \0At" A\x88\xF5\0j"6\x90u  6\x94u \0Aj"\0A G\r\0\vA\xEC\xF4\0 A(k"\0Ax kA\x07q"k"6\0A\xF8\xF4\0  j"6\0  Ar6 \0 jA(6A\xFC\xF4\0A\xC8\xF8\0(\x006\0\f\v  O\r  I\r \0(\fA\bq\r \0  j6A\xF8\xF4\0 Ax kA\x07q"\0j"6\0A\xEC\xF4\0A\xEC\xF4\0(\0 j" \0k"\x006\0  \0Ar6  jA(6A\xFC\xF4\0A\xC8\xF8\0(\x006\0\f\vA\0!\0\f\vA\0!\0\f\vA\xF0\xF4\0(\0 K@A\xF0\xF4\0 6\0\v  j!A\xA0\xF8\0!\0@@  \0(\0"G@ \0(\b"\0\r\f\v\v \0-\0\fA\bqE\r\vA\xA0\xF8\0!\0@@ \0(\0" M@   \0(j"I\r\v \0(\b!\0\f\v\vA\xEC\xF4\0 A(k"\0Ax kA\x07q"k"\x076\0A\xF8\xF4\0  j"6\0  \x07Ar6 \0 jA(6A\xFC\xF4\0A\xC8\xF8\0(\x006\0  A\' kA\x07qjA/k"\0 \0 AjI\x1B"A\x1B6 A\xA8\xF8\0)\x007 A\xA0\xF8\0)\x007\bA\xA8\xF8\0 A\bj6\0A\xA4\xF8\0 6\0A\xA0\xF8\0 6\0A\xAC\xF8\0A\x006\0 Aj!@ "\0A\x076 \0Aj! \0A\bj I\r\0\v  F\r\0  (A~q6   k"Ar6  6\0\x7F A\xFFM@ A\xF8qA\x88\xF5\0j!\0\x7FA\xE0\xF4\0(\0"A Avt"qE@A\xE0\xF4\0  r6\0 \0\f\v \0(\b\v! \0 6\b  6\fA\f!A\b\f\vA!\0 A\xFF\xFF\xFF\x07M@ A& A\bvg"\0kvAq \0AtkA>j!\0\v  \x006 B\x007 \0AtA\x90\xF7\0j!@@A\xE4\xF4\0(\0"A \0t"qE@A\xE4\xF4\0  r6\0  6\0  6\f\v A \0AvkA\0 \0AG\x1Bt!\0 (\0!@ "(Axq F\r \0Av! \0At!\0  Aqj"("\r\0\v  6  6\vA\b! ! !\0A\f\f\v (\b"\0 6\f  6\b  \x006\bA\0!\0A!A\f\v j 6\0  j \x006\0\vA\xEC\xF4\0(\0"\0 M\r\0A\xEC\xF4\0 \0 k"6\0A\xF8\xF4\0A\xF8\xF4\0(\0"\0 j"6\0  Ar6 \0 Ar6 \0A\bj!\0\f\vA\xDC\xF4\0A06\0A\0!\0\f\v \0 6\0 \0 \0( j6 Ax kA\x07qj"	 Ar6 Ax kA\x07qj"  	j"k!@A\xF8\xF4\0(\0 F@A\xF8\xF4\0 6\0A\xEC\xF4\0A\xEC\xF4\0(\0 j"6\0  Ar6\f\vA\xF4\xF4\0(\0 F@A\xF4\xF4\0 6\0A\xE8\xF4\0A\xE8\xF4\0(\0 j"6\0  Ar6  j 6\0\f\v ("AqAF@ Axq!\b (\f!@ A\xFFM@ (\b"\0 F@A\xE0\xF4\0A\xE0\xF4\0(\0A~ Avwq6\0\f\v \0 6\f  \x006\b\f\v (!\x07@  G@ (\b" 6\f  6\b\f\v@ ("\x7F Aj ("E\r Aj\v!\0@ \0! "Aj!\0 ("\r\0 Aj!\0 ("\r\0\v A\x006\0\f\vA\0!\v \x07E\r\0@ ("\0At"(\x90w F@ A\x90\xF7\0j 6\0 \rA\xE4\xF4\0A\xE4\xF4\0(\0A~ \0wq6\0\f\v@  \x07(F@ \x07 6\f\v \x07 6\v E\r\v  \x076 ("@  6  6\v ("E\r\0  6  6\v  \bj"(!  \bj!\v  A~q6  Ar6  j 6\0 A\xFFM@ A\xF8qA\x88\xF5\0j!\x7FA\xE0\xF4\0(\0"A Avt"qE@A\xE0\xF4\0  r6\0 \f\v (\b\v!  6\b  6\f  6\f  6\b\f\vA! A\xFF\xFF\xFF\x07M@ A& A\bvg"kvAq AtkA>j!\v  6 B\x007 AtA\x90\xF7\0j!@@A\xE4\xF4\0(\0"\0A t"qE@A\xE4\xF4\0 \0 r6\0  6\0  6\f\v A AvkA\0 AG\x1Bt! (\0!\0@ \0"(Axq F\r Av!\0 At!  \0Aqj"("\0\r\0\v  6  6\v  6\f  6\b\f\v (\b" 6\f  6\b A\x006  6\f  6\b\v 	A\bj!\0\f\v@ \x07E\r\0@ ("At"(\x90w F@ A\x90\xF7\0j \x006\0 \0\rA\xE4\xF4\0 	A~ wq"	6\0\f\v@  \x07(F@ \x07 \x006\f\v \x07 \x006\v \0E\r\v \0 \x076 ("@ \0 6  \x006\v ("E\r\0 \0 6  \x006\v@ AM@   j"\0Ar6 \0 j"\0 \0(Ar6\f\v  Ar6  j" Ar6  j 6\0 A\xFFM@ A\xF8qA\x88\xF5\0j!\0\x7FA\xE0\xF4\0(\0"A Avt"qE@A\xE0\xF4\0  r6\0 \0\f\v \0(\b\v! \0 6\b  6\f  \x006\f  6\b\f\vA!\0 A\xFF\xFF\xFF\x07M@ A& A\bvg"\0kvAq \0AtkA>j!\0\v  \x006 B\x007 \0AtA\x90\xF7\0j!@@ 	A \0t"qE@A\xE4\xF4\0  	r6\0  6\0  6\f\v A \0AvkA\0 \0AG\x1Bt!\0 (\0!@ "(Axq F\r \0Av! \0At!\0  Aqj"("\r\0\v  6  6\v  6\f  6\b\f\v (\b"\0 6\f  6\b A\x006  6\f  \x006\b\v A\bj!\0\f\v@ 	E\r\0@ ("At"(\x90w F@ A\x90\xF7\0j \x006\0 \0\rA\xE4\xF4\0 \vA~ wq6\0\f\v@  	(F@ 	 \x006\f\v 	 \x006\v \0E\r\v \0 	6 ("@ \0 6  \x006\v ("E\r\0 \0 6  \x006\v@ AM@   j"\0Ar6 \0 j"\0 \0(Ar6\f\v  Ar6  j" Ar6  j 6\0 \b@ \bAxqA\x88\xF5\0j!A\xF4\xF4\0(\0!\0\x7FA \bAvt" qE@A\xE0\xF4\0  r6\0 \f\v (\b\v!  \x006\b  \x006\f \0 6\f \0 6\b\vA\xF4\xF4\0 6\0A\xE8\xF4\0 6\0\v A\bj!\0\v \nAj$\0 \0\v\x82\f\b\x7F@ \0E\r\0 \0A\bk" \0Ak(\0"Axq"\0j!@ Aq\r\0 AqE\r  (\0"k"A\xF0\xF4\0(\0I\r \0 j!\0@@@A\xF4\xF4\0(\0 G@ (\f! A\xFFM@  (\b"G\rA\xE0\xF4\0A\xE0\xF4\0(\0A~ Avwq6\0\f\v (!  G@ (\b" 6\f  6\b\f\v ("\x7F Aj ("E\r Aj\v!@ !\b "Aj! ("\r\0 Aj! ("\r\0\v \bA\x006\0\f\v ("AqAG\rA\xE8\xF4\0 \x006\0  A~q6  \0Ar6  \x006\0\v  6\f  6\b\f\vA\0!\v E\r\0@ ("At"(\x90w F@ A\x90\xF7\0j 6\0 \rA\xE4\xF4\0A\xE4\xF4\0(\0A~ wq6\0\f\v@  (F@  6\f\v  6\v E\r\v  6 ("@  6  6\v ("E\r\0  6  6\v  O\r\0 ("AqE\r\0@@@@ AqE@A\xF8\xF4\0(\0 F@A\xF8\xF4\0 6\0A\xEC\xF4\0A\xEC\xF4\0(\0 \0j"\x006\0  \0Ar6 A\xF4\xF4\0(\0G\rA\xE8\xF4\0A\x006\0A\xF4\xF4\0A\x006\0\vA\xF4\xF4\0(\0" F@A\xF4\xF4\0 6\0A\xE8\xF4\0A\xE8\xF4\0(\0 \0j"\x006\0  \0Ar6 \0 j \x006\0\v Axq \0j!\0 (\f! A\xFFM@ (\b" F@A\xE0\xF4\0A\xE0\xF4\0(\0A~ Avwq6\0\f\v  6\f  6\b\f\v (!\x07  G@ (\b" 6\f  6\b\f\v ("\x7F Aj ("E\r Aj\v!@ !\b "Aj! ("\r\0 Aj! ("\r\0\v \bA\x006\0\f\v  A~q6  \0Ar6 \0 j \x006\0\f\vA\0!\v \x07E\r\0@ ("At"(\x90w F@ A\x90\xF7\0j 6\0 \rA\xE4\xF4\0A\xE4\xF4\0(\0A~ wq6\0\f\v@  \x07(F@ \x07 6\f\v \x07 6\v E\r\v  \x076 ("@  6  6\v ("E\r\0  6  6\v  \0Ar6 \0 j \x006\0  G\r\0A\xE8\xF4\0 \x006\0\v \0A\xFFM@ \0A\xF8qA\x88\xF5\0j!\x7FA\xE0\xF4\0(\0"A \0Avt"\0qE@A\xE0\xF4\0 \0 r6\0 \f\v (\b\v!\0  6\b \0 6\f  6\f  \x006\b\vA! \0A\xFF\xFF\xFF\x07M@ \0A& \0A\bvg"kvAq AtkA>j!\v  6 B\x007 AtA\x90\xF7\0j!\x7F@\x7FA\xE4\xF4\0(\0"A t"qE@A\xE4\xF4\0  r6\0  6\0A!A\b\f\v \0A AvkA\0 AG\x1Bt! (\0!@ "(Axq \0F\r Av! At!  Aqj"("\r\0\v  6A! !A\b\v!\0 ! \f\v (\b" 6\f  6\bA!\0A\b!A\0\v!  j 6\0  6\f \0 j 6\0A\x80\xF5\0A\x80\xF5\0(\0Ak"A\x7F \x1B6\0\v\v\v\xD7i\x88\0A\x88\b\v*\0\0\0;\0\0\0Z\0\0\0x\0\0\0\x97\0\0\0\xB5\0\0\0\xD4\0\0\0\xF3\0\0\0\0\x000\0\0N\0A\xC0\b\v\xAD\x9A\x99>\x9A\x99>\xCD\xCCL>\0\0\x80>\x9A\x99\x99>\x9A\x99\x99>\0\0\0\0\0\0\0\0)\\\x8F=)\\\x8F=\xCD\xCC\xCC=\x9A\x99>33\xB3>\xCD\xCC\f?\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0A\x80\n\v\r\0\0\0\0\0\0\0\0\0\0A\xC0\n\v\x90\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0O\xBBag\xAC\xDD?-DT\xFB!\xE9?\x9B\xF6\x81\xD2\vs\xEF?-DT\xFB!\xF9?\xE2e/"\x7F+z<\x07\\3&\xA6\x81<\xBD\xCB\xF0z\x88\x07p<\x07\\3&\xA6\x91<-DT\xFB!\xE9?-DT\xFB!\xE9\xBF\xD2!3\x7F|\xD9@\xD2!3\x7F|\xD9\xC0\0A\xDF\v\v\xE8\x80-DT\xFB!	@-DT\xFB!	\xC0\0\0\0\0\0\0\0\0\0\0\0\0\x83\xF9\xA2\0DNn\0\xFC)\0\xD1W\'\0\xDD4\xF5\0b\xDB\xC0\0<\x99\x95\0A\x90C\0cQ\xFE\0\xBB\xDE\xAB\0\xB7a\xC5\0:n$\0\xD2MB\0I\xE0\0	\xEA.\0\x92\xD1\0\xEB\xFE\0)\xB1\0\xE8>\xA7\0\xF55\x82\0D\xBB.\0\x9C\xE9\x84\0\xB4&p\0A~_\0\xD6\x919\0S\x839\0\x9C\xF49\0\x8B_\x84\0(\xF9\xBD\0\xF8;\0\xDE\xFF\x97\0\x98\0/\xEF\0\nZ\x8B\0mm\0\xCF~6\0	\xCB\'\0FO\xB7\0\x9Ef?\0-\xEA_\0\xBA\'u\0\xE5\xEB\xC7\0={\xF1\0\xF79\x07\0\x92R\x8A\0\xFBk\xEA\0\xB1_\0\b]\x8D\x000V\0{\xFCF\0\xF0\xABk\0 \xBC\xCF\x006\xF4\x9A\0\xE3\xA9\0^a\x91\0\b\x1B\xE6\0\x85\x99e\0\xA0_\0\x8D@h\0\x80\xD8\xFF\0\'sM\01\0\xCAV\0\xC9\xA8s\0{\xE2`\0k\x8C\xC0\0\xC4G\0\xCDg\xC3\0	\xE8\xDC\0Y\x83*\0\x8Bv\xC4\0\xA6\x96\0D\xAF\xDD\0W\xD1\0\xA5>\0\x07\xFF\x003~?\0\xC22\xE8\0\x98O\xDE\0\xBB}2\0&=\xC3\0k\xEF\0\x9F\xF8^\x005:\0\x7F\xF2\xCA\0\xF1\x87\0|\x90!\0j$|\0\xD5n\xFA\x000-w\0;C\0\xB5\xC6\0\xC3\x9D\0\xAD\xC4\xC2\0,MA\0\f\0]\0\x86}F\0\xE3q-\0\x9B\xC6\x9A\x003b\0\0\xB4\xD2|\0\xB4\xA7\x97\x007U\xD5\0\xD7>\xF6\0\xA3\0Mv\xFC\0d\x9D*\0p\xD7\xAB\0c|\xF8\0z\xB0W\0\xE7\0\xC0IV\0;\xD6\xD9\0\xA7\x848\0$#\xCB\0\xD6\x8Aw\0ZT#\0\0\xB9\0\xF1\n\x1B\0\xCE\xDF\0\x9F1\xFF\0fj\0\x99Wa\0\xAC\xFBG\0~\x7F\xD8\0"e\xB7\x002\xE8\x89\0\xE6\xBF`\0\xEF\xC4\xCD\0l6	\0]?\xD4\0\xDE\xD7\0X;\xDE\0\xDE\x9B\x92\0\xD2"(\0(\x86\xE8\0\xE2XM\0\xC6\xCA2\0\b\xE3\0\xE0}\xCB\0\xC0P\0\xF3\xA7\0\xE0[\0.4\0\x83b\0\x83H\0\xF5\x8E[\0\xAD\xB0\x7F\0\xE9\xF2\0HJC\0g\xD3\0\xAA\xDD\xD8\0\xAE_B\0ja\xCE\0\n(\xA4\0\xD3\x99\xB4\0\xA6\xF2\0\\w\x7F\0\xA3\xC2\x83\0a<\x88\0\x8Asx\0\xAF\x8CZ\0o\xD7\xBD\0-\xA6c\0\xF4\xBF\xCB\0\x8D\x81\xEF\0&\xC1g\0U\xCAE\0\xCA\xD96\0(\xA8\xD2\0\xC2a\x8D\0\xC9w\0&\0F\x9B\0\xC4Y\xC4\0\xC8\xC5D\0M\xB2\x91\0\0\xF3\0\xD4C\xAD\0)I\xE5\0\xFD\xD5\0\0\xBE\xFC\0\x94\xCC\0p\xCE\xEE\0>\xF5\0\xEC\xF1\x80\0\xB3\xE7\xC3\0\xC7\xF8(\0\x93\x94\0\xC1q>\0.	\xB3\0\vE\xF3\0\x88\x9C\0\xAB {\0.\xB5\x9F\0G\x92\xC2\0{2/\0\fUm\0r\xA7\x90\0k\xE7\x001\xCB\x96\0yJ\0Ay\xE2\0\xF4\xDF\x89\0\xE8\x94\x97\0\xE2\xE6\x84\0\x991\x97\0\x88\xEDk\0__6\0\xBB\xFD\0H\x9A\xB4\0g\xA4l\0qrB\0\x8D]2\0\x9F\xB8\0\xBC\xE5	\0\x8D1%\0\xF7t9\x000\0\r\f\0K\bh\0,\xEEX\0G\xAA\x90\0t\xE7\0\xBD\xD6$\0\xF7}\xA6\0nHr\0\x9F\xEF\0\x8E\x94\xA6\0\xB4\x91\xF6\0\xD1SQ\0\xCF\n\xF2\0 \x983\0\xF5K~\0\xB2ch\0\xDD>_\0@]\0\x85\x89\x7F\0UR)\x007d\xC0\0m\xD8\x002H2\0[Lu\0Nq\xD4\0ETn\0\v	\xC1\0*\xF5i\0f\xD5\0\'\x07\x9D\0]P\0\xB4;\xDB\0\xEAv\xC5\0\x87\xF9\0Ik}\0\'\xBA\0\x96i)\0\xC6\xCC\xAC\0\xADT\0\x90\xE2j\0\x88\xD9\x89\0,rP\0\xA4\xBE\0w\x07\x94\0\xF30p\0\0\xFC\'\0\xEAq\xA8\0f\xC2I\0d\xE0=\0\x97\xDD\x83\0\xA3?\x97\0C\x94\xFD\0\r\x86\x8C\x001A\xDE\0\x929\x9D\0\xDDp\x8C\0\xB7\xE7\0\b\xDF;\07+\0\\\x80\xA0\0Z\x80\x93\0\x92\0\xE8\xD8\0l\x80\xAF\0\xDB\xFFK\x008\x90\0Yv\0b\xA5\0a\xCB\xBB\0\xC7\x89\xB9\0@\xBD\0\xD2\xF2\0Iu\'\0\xEB\xB6\xF6\0\xDB"\xBB\0\n\xAA\0\x89&/\0d\x83v\0	;3\0\x94\0Q:\xAA\0\xA3\xC2\0\xAF\xED\xAE\0\\&\0m\xC2M\0-z\x9C\0\xC0V\x97\0?\x83\0	\xF0\xF6\0+@\x8C\0m1\x99\x009\xB4\x07\0\f \0\xD8\xC3[\0\xF5\x92\xC4\0\xC6\xADK\0N\xCA\xA5\0\xA77\xCD\0\xE6\xA96\0\xAB\x92\x94\0\xDDBh\0c\xDE\0v\x8C\xEF\0h\x8BR\0\xFC\xDB7\0\xAE\xA1\xAB\0\xDF1\0\0\xAE\xA1\0\f\xFB\xDA\0dMf\0\xED\xB7\0)e0\0WV\xBF\0G\xFF:\0j\xF9\xB9\0u\xBE\xF3\0(\x93\xDF\0\xAB\x800\0f\x8C\xF6\0\xCB\0\xFA"\0\xD9\xE4\0=\xB3\xA4\0W\x1B\x8F\x006\xCD	\0NB\xE9\0\xBE\xA4\x003#\xB5\0\xF0\xAA\0Oe\xA8\0\xD2\xC1\xA5\0\v?\0[x\xCD\0#\xF9v\0{\x8B\0\x89r\0\xC6\xA6S\0on\xE2\0\xEF\xEB\0\0\x9BJX\0\xC4\xDA\xB7\0\xAAf\xBA\0v\xCF\xCF\0\xD1\0\xB1\xF1-\0\x8C\x99\xC1\0\xC3\xADw\0\x86H\xDA\0\xF7]\xA0\0\xC6\x80\xF4\0\xAC\xF0/\0\xDD\xEC\x9A\0?\\\xBC\0\xD0\xDEm\0\x90\xC7\0*\xDB\xB6\0\xA3%:\0\0\xAF\x9A\0\xADS\x93\0\xB6W\0)-\xB4\0K\x80~\0\xDA\x07\xA7\0v\xAA\0{Y\xA1\0*\0\xDC\xB7-\0\xFA\xE5\xFD\0\x89\xDB\xFE\0\x89\xBE\xFD\0\xE4vl\0\xA9\xFC\0>\x80p\0\x85n\0\xFD\x87\xFF\0(>\x07\0ag3\0*\x86\0M\xBD\xEA\0\xB3\xE7\xAF\0\x8Fmn\0\x95g9\x001\xBF[\0\x84\xD7H\x000\xDF\0\xC7-C\0%a5\0\xC9p\xCE\x000\xCB\xB8\0\xBFl\xFD\0\xA4\0\xA2\0l\xE4\0Z\xDD\xA0\0!oG\0b\xD2\0\xB9\\\x84\0paI\0kV\xE0\0\x99R\0PU7\0\xD5\xB7\x003\xF1\xC4\0n_\0]0\xE4\0\x85.\xA9\0\xB2\xC3\0\xA126\0\b\xB7\xA4\0\xEA\xB1\xD4\0\xF7!\0\x8Fi\xE4\0\'\xFFw\0\f\x80\0\x8D@-\0O\xCD\xA0\0 \xA5\x99\0\xB3\xA2\xD3\0/]\n\0\xB4\xF9B\0\xDA\xCB\0}\xBE\xD0\0\x9B\xDB\xC1\0\xAB\xBD\0\xCA\xA2\x81\0\bj\\\0.U\0\'\0U\0\x7F\xF0\0\xE1\x07\x86\0\vd\0\x96A\x8D\0\x87\xBE\xDE\0\xDA\xFD*\0k%\xB6\0{\x894\0\xF3\xFE\0\xB9\xBF\x9E\0hjO\0J*\xA8\0O\xC4Z\0-\xF8\xBC\0\xD7Z\x98\0\xF4\xC7\x95\0\rM\x8D\0 :\xA6\0\xA4W_\0?\xB1\0\x808\x95\0\xCC \0q\xDD\x86\0\xC9\xDE\xB6\0\xBF`\xF5\0Me\0\x07k\0\x8C\xB0\xAC\0\xB2\xC0\xD0\0QUH\0\xFB\0\x95r\xC3\0\xA3;\0\xC0@5\0\xDC{\0\xE0E\xCC\0N)\xFA\0\xD6\xCA\xC8\0\xE8\xF3A\0|d\xDE\0\x9Bd\xD8\0\xD9\xBE1\0\xA4\x97\xC3\0wX\xD4\0i\xE3\xC5\0\xF0\xDA\0\xBA:<\0FF\0Uu_\0\xD2\xBD\xF5\0n\x92\xC6\0\xAC.]\0D\xED\0>B\0a\xC4\x87\0)\xFD\xE9\0\xE7\xD6\xF3\0"|\xCA\0o\x915\0\b\xE0\xC5\0\xFF\xD7\x8D\0nj\xE2\0\xB0\xFD\xC6\0\x93\b\xC1\0|]t\0k\xAD\xB2\0\xCDn\x9D\0>r{\0\xC6j\0\xF7\xCF\xA9\0)s\xDF\0\xB5\xC9\xBA\0\xB7\0Q\0\xE2\xB2\r\0t\xBA$\0\xE5}`\0t\xD8\x8A\0\r,\0\x81\f\0~f\x94\0)\0\x9Fzv\0\xFD\xFD\xBE\0VE\xEF\0\xD9~6\0\xEC\xD9\0\x8B\xBA\xB9\0\xC4\x97\xFC\x001\xA8\'\0\xF1n\xC3\0\x94\xC56\0\xD8\xA8V\0\xB4\xA8\xB5\0\xCF\xCC\0\x89-\0oW4\0,V\x89\0\x99\xCE\xE3\0\xD6 \xB9\0k^\xAA\0>*\x9C\0_\xCC\0\xFD\vJ\0\xE1\xF4\xFB\0\x8E;m\0\xE2\x86,\0\xE9\xD4\x84\0\xFC\xB4\xA9\0\xEF\xEE\xD1\0.5\xC9\0/9a\x008!D\0\x1B\xD9\xC8\0\x81\xFC\n\0\xFBJj\0/\xD8\0S\xB4\x84\0N\x99\x8C\0T"\xCC\0*U\xDC\0\xC0\xC6\xD6\0\v\x96\0p\xB8\0i\x95d\0&Z`\0?R\xEE\0\x7F\0\xF4\xB5\0\xFC\xCB\xF5\x004\xBC-\x004\xBC\xEE\0\xE8]\xCC\0\xDD^`\0g\x8E\x9B\0\x923\xEF\0\xC9\xB8\0aX\x9B\0\xE1W\xBC\0Q\x83\xC6\0\xD8>\0\xDDqH\0-\xDD\0\xAF\xA1\0!,F\0Y\xF3\xD7\0\xD9z\x98\0\x9ET\xC0\0O\x86\xFA\0V\xFC\0\xE5y\xAE\0\x89"6\x008\xAD"\0g\x93\xDC\0U\xE8\xAA\0\x82&8\0\xCA\xE7\x9B\0Q\r\xA4\0\x993\xB1\0\xA9\xD7\0iH\0e\xB2\xF0\0\x7F\x88\xA7\0\x88L\x97\0\xF9\xD16\0!\x92\xB3\0{\x82J\0\x98\xCF!\0@\x9F\xDC\0\xDCGU\0\xE1t:\0g\xEBB\0\xFE\x9D\xDF\0^\xD4_\0{g\xA4\0\xBA\xACz\0U\xF6\xA2\0+\x88#\0A\xBAU\0Yn\b\0!*\x86\x009G\x83\0\x89\xE3\xE6\0\xE5\x9E\xD4\0I\xFB@\0\xFFV\xE9\0\xCA\0\xC5Y\x8A\0\x94\xFA+\0\xD3\xC1\xC5\0\xC5\xCF\0\xDBZ\xAE\0G\xC5\x86\0\x85Cb\0!\x86;\0,y\x94\0a\x87\0*L{\0\x80,\0C\xBF\0\x88&\x90\0x<\x89\0\xA8\xC4\xE4\0\xE5\xDB{\0\xC4:\xC2\0&\xF4\xEA\0\xF7g\x8A\0\r\x92\xBF\0e\xA3+\0=\x93\xB1\0\xBD|\v\0\xA4Q\xDC\0\'\xDDc\0i\xE1\xDD\0\x9A\x94\0\xA8)\x95\0h\xCE(\0	\xED\xB4\0D\x9F \0N\x98\xCA\0p\x82c\0~|#\0\xB92\0\xA7\xF5\x8E\0V\xE7\0!\xF1\b\0\xB5\x9D*\0o~M\0\xA5Q\0\xB5\xF9\xAB\0\x82\xDF\xD6\0\x96\xDDa\06\0\xC4:\x9F\0\x83\xA2\xA1\0r\xEDm\x009\x8Dz\0\x82\xB8\xA9\0k2\\\0F\'[\0\x004\xED\0\xD2\0w\0\xFC\xF4U\0YM\0\xE0q\x80\0A\xD3!\v\xAD@\xFB!\xF9?\0\0\0\0-Dt>\0\0\0\x80\x98F\xF8<\0\0\0`Q\xCCx;\0\0\0\x80\x83\x1B\xF09\0\0\0@ %z8\0\0\0\x80"\x82\xE36\0\0\0\0\xF3i5\xFE\x82+eGg@\0\0\0\0\0\x008C\0\0\xFA\xFEB.v\xBF:;\x9E\xBC\x9A\xF7\f\xBD\xBD\xFD\xFF\xFF\xFF\xFF\xDF?<TUUUU\xC5?\x91+\xCFUU\xA5?\xD0\xA4g\x81?\0\0\0\0\0\0\xC8B\xEF9\xFA\xFEB.\xE6?$\xC4\x82\xFF\xBD\xBF\xCE?\xB5\xF4\f\xD7\bk\xAC?\xCCPF\xD2\xAB\xB2\x83?\x84:N\x9B\xE0\xD7U?\0A\x8E#\v\xD21\xF0?n\xBF\x88O;\x9B<53\xFB\xA9=\xF6\xEF?]\xDC\xD8\x9C`q\xBCa\x80w>\x9A\xEC\xEF?\xD1f\x87z^\x90\xBC\x85\x7Fn\xE8\xE3\xEF?\xF6g5R\xD2\x8C<t\x85\xD3\xB0\xD9\xEF?\xFA\x8E\xF9#\x80\xCE\x8B\xBC\xDE\xF6\xDD)k\xD0\xEF?a\xC8\xE6aN\xF7`<\xC8\x9BuE\xC7\xEF?\x99\xD33[\xE4\xA3\x90<\x83\xF3\xC6\xCA>\xBE\xEF?m{\x83]\xA6\x9A\x97<\x89\xF9lX\xB5\xEF?\xFC\xEF\xFD\x92\xB5\x8E<\xF7Gr+\x92\xAC\xEF?\xD1\x9C/p=\xBE><\xA2\xD1\xD32\xEC\xA3\xEF?\vn\x90\x894j\xBC\x1B\xD3\xFE\xAFf\x9B\xEF?\xBD/*RV\x95\xBCQ[\xD0\x93\xEF?U\xEAN\x8C\xEF\x80P\xBC\xCC1l\xC0\xBD\x8A\xEF?\xF4\xD5\xB9#\xC9\x91\xBC\xE0-\xA9\xAE\x9A\x82\xEF?\xAFU\\\xE9\xE3\xD3\x80<Q\x8E\xA5\xC8\x98z\xEF?H\x93\xA5\xEA\x1B\x80\xBC{Q}<\xB8r\xEF?=2\xDEU\xF0\x8F\xBC\xEA\x8D\x8C8\xF9j\xEF?\xBFS?\x8C\x89\x8B<u\xCBo\xEB[c\xEF?&\xEBv\x9C\xD9\x96\xBC\xD4\\\x84\xE0[\xEF?`/:>\xF7\xEC\x9A<\xAA\xB9h1\x87T\xEF?\x9D8\x86\xCB\x82\xE7\x8F\xBC\xD9\xFC"PM\xEF?\x8D\xC3\xA6DAo\x8A<\xD6\x8Cb\x88;F\xEF?}\xE4\xB0z\x80<\x96\xDC}\x91I?\xEF?\x94\xA8\xA8\xE3\xFD\x8E\x96<8bunz8\xEF?}Ht\xF2^\x87<?\xA6\xB2O\xCE1\xEF?\xF2\xE7\x98+G\x80<\xDD|\xE2eE+\xEF?^\bq?{\xB8\x96\xBC\x81c\xF5\xE1\xDF$\xEF?1\xAB	m\xE1\xF7\x82<\xE1\xDE\xF5\x9D\xEF?\xFA\xBFo\x9B!=\xBC\x90\xD9\xDA\xD0\x7F\xEF?\xB4\n\fr\x827\x8B<\v\xE4\xA6\x85\xEF?\x8F\xCB\xCE\x89\x92n<V/>\xA9\xAF\f\xEF?\xB6\xAB\xB0MuM\x83<\xB71\n\xFE\xEF?Lt\xAC\xE2B\x86<1\xD8L\xFCp\xEF?J\xF8\xD3]9\xDD\x8F<\xFFd\xB2\b\xFC\xEE?[\x8E;\x80\xA3\x86\xBC\xF1\x9F\x92_\xC5\xF6\xEE?hPK\xCC\xEDJ\x92\xBC\xCB\xA9:7\xA7\xF1\xEE?\x8E-Q\x1B\xF8\x07\x99\xBCf\xD8m\xAE\xEC\xEE?\xD26\x94>\xE8\xD1q\xBC\xF7\x9F\xE54\xDB\xE7\xEE?\x1B\xCE\xB3\x99\xBC\xE5\xA8\xC3-\xE3\xEE?mL*\xA7H\x9F\x85<"4L\xA6\xDE\xEE?\x8Ai(z`\x93\xBC\x80\xACE\xDA\xEE?[\x89H\x8F\xA7X\xBC*.\xF7!\n\xD6\xEE?\x1B\x9AIg\x9B,|\xBC\x97\xA8P\xD9\xF5\xD1\xEE?\xAC\xC2`\xEDcC<-\x89a`\b\xCE\xEE?\xEFd;	f\x96<W\0\xEDA\xCA\xEE?y\xA1\xDA\xE1\xCCn<\xD0<\xC1\xB5\xA2\xC6\xEE?0?\x8E\xFF\x93<\xDE\xD3\xD7\xF0*\xC3\xEE?\xB0\xAFz\xBB\xCE\x90v<\'*6\xD5\xDA\xBF\xEE?w\xE0T\xEB\xBD\x93<\r\xDD\xFD\x99\xB2\xBC\xEE?\x8E\xA3q\x004\x94\x8F\xBC\xA7,\x9Dv\xB2\xB9\xEE?I\xA3\x93\xDC\xCC\xDE\x87\xBCBf\xCF\xA2\xDA\xB6\xEE?_8\xBD\xC6\xDEx\xBC\x82O\x9DV+\xB4\xEE?\xF6\\{\xECF\x86\xBC\x92]\xCA\xA4\xB1\xEE?\x8E\xD7\xFD5\x93<\xDA\'\xB56G\xAF\xEE?\x9B\x8A/\xB7\x98{<\xFD\xC7\x97\xD4\xAD\xEE?	T\xE2\xE1c\x90<)TH\xDD\x07\xAB\xEE?\xEA\xC6P\x85\xC74<\xB7FY\x8A&\xA9\xEE?5\xC0d+\xE62\x94<H!\xADo\xA7\xEE?\x9Fv\x99aJ\xE4\x8C\xBC	\xDCv\xB9\xE1\xA5\xEE?\xA8M\xEF;\xC53\x8C\xBC\x85U:\xB0~\xA4\xEE?\xAE\xE9+\x89xS\x84\xBC \xC3\xCC4F\xA3\xEE?XXVx\xDD\xCE\x93\xBC%"U\x828\xA2\xEE?d~\x80\xAAW<s\xA9L\xD4U\xA1\xEE?("^\xBF\xEF\xB3\x93\xBC\xCD;\x7Ff\x9E\xA0\xEE?\x82\xB94\x87\xADj\xBC\xBF\xDA\vu\xA0\xEE?\xEE\xA9m\xB8\xEFgc\xBC/e<\xB2\x9F\xEE?Q\x88\xE0T=\xDC\x80\xBC\x84\x94Q\xF9}\x9F\xEE?\xCF>Z~dx\xBCt_\xEC\xE8u\x9F\xEE?\xB0}\x8B\xC0J\xEE\x86\xBCt\x81\xA5H\x9A\x9F\xEE?\x8A\xE6U2\x86\xBC\xC9gBV\xEB\x9F\xEE?\xD3\xD4	^\xCB\x9C\x90<?]\xDEOi\xA0\xEE?\xA5M\xB9\xDC2{\xBC\x87\xEBs\xA1\xEE?k\xC0gT\xFD\xEC\x94<2\xC10\xED\xA1\xEE?Ul\xD6\xAB\xE1\xEBe<bN\xCF6\xF3\xA2\xEE?B\xCF\xB3/\xC5\xA1\x88\xBC>T\'\xA4\xEE?47;\xF1\xB6i\x93\xBC\xCEL\x99\x89\xA5\xEE?\xFF:\x84^\x80\xBC\xAD\xC7#F\xA7\xEE?nWr\xD8P\xD4\x94\xBC\xED\x92D\x9B\xD9\xA8\xEE?\0\x8A[g\xAD\x90<\x99f\x8A\xD9\xC7\xAA\xEE?\xB4\xEA\xF0\xC1/\xB7\x8D<\xDB\xA0*B\xE5\xAC\xEE?\xFF\xE7\xC5\x9C`\xB6e\xBC\x8CD\xB52\xAF\xEE?D_\xF3Y\x83\xF6{<6w\x99\xAE\xB1\xEE?\x83=\xA7	\x93\xBC\xC6\xFF\x91\v[\xB4\xEE?)l\x8B\xB8\xA9]\xBC\xE5\xC5\xCD\xB07\xB7\xEE?Y\xB9\x90|\xF9#l\xBCR\xC8\xCBD\xBA\xEE?\xAA\xF9\xF4"CC\x92\xBCPN\xDE\x9F\x82\xBD\xEE?K\x8Ef\xD7l\xCA\x85\xBC\xBA\x07\xCAp\xF1\xC0\xEE?\'\xCE\x91+\xFC\xAFq<\x90\xF0\xA3\x82\x91\xC4\xEE?\xBBs\n\xE15\xD2m<##\xE3c\xC8\xEE?c"b"\xC5\x87\xBCe\xE5]{f\xCC\xEE?\xD51\xE2\xE3\x86\x8B<3-J\xEC\x9B\xD0\xEE?\xBB\xBC\xD3\xD1\xBB\x91\xBC]%>\xB2\xD5\xEE?\xD21\xEE\x9C1\xCC\x90<X\xB30\x9E\xD9\xEE?\xB3Zsn\x84i\x84<\xBF\xFDyUk\xDE\xEE?\xB4\x9D\x8E\x97\xCD\xDF\x82\xBCz\xF3\xD3\xBFk\xE3\xEE?\x873\xCB\x92w\x8C<\xAD\xD3Z\x99\x9F\xE8\xEE?\xFA\xD9\xD1J\x8F{\x90\xBCf\xB6\x8D)\x07\xEE\xEE?\xBA\xAE\xDCV\xD9\xC3U\xBC\xFBO\xB8\xA2\xF3\xEE?@\xF6\xA6=\xA4\x90\xBC:Y\xE5\x8Dr\xF9\xEE?4\x93\xAD8\xF4\xD6h\xBCG^\xFB\xF2v\xFF\xEE?5\x8AXk\xE2\xEE\x91\xBCJ\xA10\xB0\xEF?\xCD\xDD_\n\xD7\xFFt<\xD2\xC1K\x90\f\xEF?\xAC\x98\x92\xFA\xFB\xBD\x91\xBC	\xD7[\xC2\xEF?\xB3\f\xAF0\xAEns<\x9CR\x85\xDD\x9B\xEF?\x94\xFD\x9F\\2\xE3\x8E<z\xD0\xFF_\xAB \xEF?\xACY	\xD1\x8F\xE0\x84<K\xD1W.\xF1\'\xEF?gN8\xAF\xCDc<\xB5\xE7\x94m/\xEF?h\x92l,kg<i\x90\xEF\xDC 7\xEF?\xD2\xB5\xCC\x83\x8A\x80\xBC\xFA\xC3]U\v?\xEF?o\xFA\xFF?]\xAD\x8F\xBC|\x89\x07J-G\xEF?I\xA9u8\xAE\r\x90\xBC\xF2\x89\r\b\x87O\xEF?\xA7\x07=\xA6\x85\xA3t<\x87\xA4\xFB\xDCX\xEF?"@ \x9E\x91\x82\xBC\x98\x83\xC9\xE3`\xEF?\xAC\x92\xC1\xD5PZ\x8E<\x852\xDB\xE6i\xEF?Kk\xACY:\x84<`\xB4\xF3!s\xEF?>\xB4\x07!\xD5\x82\xBC_\x9B{3\x97|\xEF?\xC9\rG;\xB9*\x89\xBC)\xA1\xF5F\x86\xEF?\xD3\x88:`\xB6t<\xF6?\x8B\xE7.\x90\xEF?qr\x9DQ\xEC\xC5\x83<\x83L\xC7\xFBQ\x9A\xEF?\xF0\x91\xD3\x8F\xF7\x8F\xBC\xDA\x90\xA4\xA2\xAF\xA4\xEF?}t#\xE2\x98\xAE\x8D\xBC\xF1g\x8E-H\xAF\xEF?\b \xAAA\xBC\xC3\x8E<\'Za\xEE\x1B\xBA\xEF?2\xEB\xA9\xC3\x94+\x84<\x97\xBAk7+\xC5\xEF?\xEE\x85\xD11\xA9d\x8A<@En[v\xD0\xEF?\xED\xE3;\xE4\xBA7\x8E\xBC\xBE\x9C\xAD\xFD\xDB\xEF?\x9D\xCD\x91M;\x89w<\xD8\x90\x9E\x81\xC1\xE7\xEF?\x89\xCC`A\xC1S<\xF1q\x8F+\xC2\xF3\xEF?\x008\xFA\xFEB.\xE6?0g\xC7\x93W\xF3.=\0\0\0\0\0\xE0\xBF[0QUUU\xD5?\x90E\xEB\xFF\xFF\xFF\xCF\xBF\xF1$\xB3\x99\xC9?\x9F\xC8\xE5uU\xC5\xBF\0\0\0\0\0\0\xE0\xBFwUUUUU\xD5?\xCB\xFD\xFF\xFF\xFF\xFF\xCF\xBF\f\xDD\x95\x99\x99\x99\xC9?\xA7EgUUU\xC5\xBF0\xDED\xA3$I\xC2?e=B\xA4\xFF\xFF\xBF\xBF\xCA\xD6*(\x84q\xBC?\xFFh\xB0C\xEB\x99\xB9\xBF\x85\xD0\xAF\xF7\x82\x81\xB7?\xCDE\xD1uR\xB5\xBF\x9F\xDE\xE0\xC3\xF04\xF7?\0\x90\xE6y\x7F\xCC\xD7\xBF\xE9,jx\xF7?\0\0\r\xC2\xEEo\xD7\xBF\xA0\xB5\xFA\b`\xF2\xF6?\0\xE0Q\xE3\xD7\xBF}\x8C\xA6\xD1\xF6?\0x(8[\xB8\xD6\xBF\xD1\xB4\xC5\vI\xB1\xF6?\0x\x80\x90U]\xD6\xBF\xBA\f/3G\x91\xF6?\0\0v\xD0\xD6\xBF#B"\x9Fq\xF6?\0\x90\x90\x86\xCA\xA8\xD5\xBF\xD9\xA5\x99OR\xF6?\0PVCO\xD5\xBF\xC4$\x8F\xAAV3\xF6?\0@k\xC37\xF6\xD4\xBF\xDC\x9Dk\xB3\xF6?\0P\xA8\xFD\xA7\x9D\xD4\xBFL\\\xC6Rd\xF6\xF5?\0\xA8\x899\x92E\xD4\xBFO,\x91\xB5g\xD8\xF5?\0\xB8\xB09\xF4\xED\xD3\xBF\xDE\x90[\xCB\xBC\xBA\xF5?\0p\x8FD\xCE\x96\xD3\xBFx\xD9\xF2a\x9D\xF5?\0\xA0\xBD@\xD3\xBF\x87VFV\x80\xF5?\0\x80F\xEF\xE2\xE9\xD2\xBF\xD3k\xE7\xCE\x97c\xF5?\0\xE008\x1B\x94\xD2\xBF\x93\x7F\xA7\xE2%G\xF5?\0\x88\xDA\x8C\xC5>\xD2\xBF\x83EB\xFF*\xF5?\0\x90\')\xE1\xE9\xD1\xBF\xDF\xBD\xB2\xDB"\xF5?\0\xF8H+m\x95\xD1\xBF\xD7\xDE4G\x8F\xF3\xF4?\0\xF8\xB9\x9AgA\xD1\xBF@(\xDE\xCFC\xD8\xF4?\0\x98\xEF\x94\xD0\xED\xD0\xBF\xC8\xA3x\xC0>\xBD\xF4?\0\xDB\xA5\x9A\xD0\xBF\x8A%\xE0\xC3\x7F\xA2\xF4?\0\xB8cR\xE6G\xD0\xBF4\x84\xD4$\x88\xF4?\0\xF0\x86E"\xEB\xCF\xBF\v-\x1B\xCEm\xF4?\0\xB0uJG\xCF\xBFT9\xD3\xD9S\xF4?\x000=D\xA4\xCE\xBFZ\x84\xB4D\':\xF4?\0\xB0\xE9D\r\xCE\xBF\xFB\xF8A\xB5 \xF4?\0\xF0w)\xA2`\xCD\xBF\xB1\xF4>\xDA\x82\x07\xF4?\0\x90\x95\xC0\xCC\xBF\x8F\xFEW]\x8F\xEE\xF3?\0\x89V) \xCC\xBF\xE9L\v\xA0\xD9\xD5\xF3?\0\x81\x8D\x81\xCB\xBF+\xC1\xC0`\xBD\xF3?\0\xD0\xD3\xCC\xC9\xE2\xCA\xBF\xB8\xDAu+$\xA5\xF3?\0\x90.@E\xCA\xBF\xD0\x9F\xCD"\x8D\xF3?\0\xF0hw\xA8\xC9\xBFz\x84\xC5[u\xF3?\x000Him\f\xC9\xBF\xE26\xADI\xCE]\xF3?\0\xC0E\xA6 q\xC8\xBF@\xD4M\x98yF\xF3?\x000\xB4\x8F\xD6\xC7\xBF$\xCB\xFF\xCE\\/\xF3?\0pb<\xB8<\xC7\xBFI\r\xA1uw\xF3?\0`7\x9B\x9A\xA3\xC6\xBF\x909>7\xC8\xF3?\0\xA0\xB7T1\v\xC6\xBFA\xF8\x95\xBBN\xEB\xF2?\x000$v}s\xC5\xBF\xD1\xA9\n\xD5\xF2?\x000\xC2\x8F{\xDC\xC4\xBF*\xFD\xB7\xA8\xF9\xBE\xF2?\0\0\xD2Q,F\xC4\xBF\xAB\x1B\fz\xA9\xF2?\0\0\x83\xBC\x8A\xB0\xC3\xBF0\xB5`r\x93\xF2?\0\0Ik\x99\x1B\xC3\xBF\xF5\xA1WW\xFA}\xF2?\0@\xA4\x90T\x87\xC2\xBF\xBF;\x9B\xB3h\xF2?\0\xA0y\xF8\xB9\xF3\xC1\xBF\xBD\xF5\x8F\x83\x9DS\xF2?\0\xA0,%\xC8`\xC1\xBF;\b\xC9\xAA\xB7>\xF2?\0 \xF7W\x7F\xCE\xC0\xBF\xB6@\xA9+*\xF2?\0\xA0\xFEI\xDC<\xC0\xBF2A\xCC\x96y\xF2?\0\x80K\xBC\xBDW\xBF\xBF\x9B\xFC\xD2 \xF2?\0@@\x96\b7\xBE\xBF\vHMI\xF4\xEC\xF1?\0@\xF9>\x98\xBD\xBFie\x8FR\xF5\xD8\xF1?\0\xA0\xD8Ng\xF9\xBB\xBF|~W#\xC5\xF1?\0`/ y\xDC\xBA\xBF\xE9&\xCBt|\xB1\xF1?\0\x80(\xE7\xC3\xC0\xB9\xBF\xB6,\f\x9E\xF1?\0\xC0r\xB3F\xA6\xB8\xBF\xBDp\xB6{\xB0\x8A\xF1?\0\0\xAC\xB3\x8D\xB7\xBF\xB6\xBC\xEF%\x8Aw\xF1?\0\x008E\xF1t\xB6\xBF\xDA1L5\x8Dd\xF1?\0\x80\x87m^\xB5\xBF\xDD_\'\x90\xB9Q\xF1?\0\xE0\xA1\xDE\\H\xB4\xBFL\xD22\xA4?\xF1?\0\xA0jM\xD93\xB3\xBF\xDA\xF9r\x8B,\xF1?\0`\xC5\xF8y \xB2\xBF1\xB5\xEC(0\xF1?\0 b\x98F\xB1\xBF\xAF4\x84\xDA\xFB\x07\xF1?\0\0\xD2jl\xFA\xAF\xBF\xB3kN\xEE\xF5\xF0?\0@wJ\x8D\xDA\xAD\xBF\xCE\x9F*]\xE4\xF0?\0\0\x85\xE4\xEC\xBC\xAB\xBF!\xA5,cD\xD2\xF0?\0\xC0@\x89\xA1\xA9\xBF\x98\xE2|\xA7\xC0\xF0?\0\xC03X\x88\xA7\xBF\xD16\xC6\x83/\xAF\xF0?\0\x80\xD6g^q\xA5\xBF9\xA0\x98\xDB\x9D\xF0?\0\x80eI\x8A\\\xA3\xBF\xDF\xE7R\xAF\xAB\x8C\xF0?\0@d\xE3I\xA1\xBF\xFB(N/\x9F{\xF0?\0\x80\xEB\x82\xC0r\x9E\xBF\x8F5\x8C\xB5j\xF0?\0\x80RR\xF1U\x9A\xBF,\xF9\xEC\xA5\xEEY\xF0?\0\x80\x81\xCFb=\x96\xBF\x90,\xD1\xCDII\xF0?\0\0\xAA\x8C\xFB(\x92\xBF\xA9\xAD\xF0\xC6\xC68\xF0?\0\0\xF9 {1\x8C\xBF\xA92ye(\xF0?\0\0\xAA]5\x84\xBFHs\xEA\'$\xF0?\0\0\xEC\xC2x\xBF\x95\xB1\b\xF0?\0\0$y	`\xBF\xFA&\xF7\xE0\xEF?\0\0\x90\x84\xF3\xEFo?t\xEAa\xC2\xA1\xEF?\0\0=5A\xDC\x87?.\x99\x81\xB0c\xEF?\0\x80\xC2\xC4\xA3\xCE\x93?\xCD\xAD\xEE<\xF6%\xEF?\0\0\x89\xC1\x9F\x9B?\xE7\x91\xC8\xE9\xEE?\0\0\xCE\xD8\xB0\xA1?\xAB\xB1\xCBx\x80\xAE\xEE?\0\xC0\xD0[\x8A\xA5?\x9B\f\x9D\xA2t\xEE?\0\x80\xD8@\x83\\\xA9?\xB5\x99\n\x83\x91:\xEE?\0\x80W\xEFj\'\xAD?V\x9A`	\xE0\xEE?\0\xC0\x98\xE5\x98u\xB0?\x98\xBBw\xE5\xCA\xED?\0 \r\xE3\xF5S\xB2?\x91|\v\xF2\x92\xED?\0\x008\x8B\xDD.\xB4?\xCE\\\xFBf\xAC\\\xED?\0\xC0W\x87Y\xB6?\x9D\xDE^\xAA,\'\xED?\0\0j5v\xDA\xB7?\xCD,k>n\xF2\xEC?\0`NC\xAB\xB9?y\xA7\xA2m\xBE\xEC?\0`\r\xBB\xC7x\xBB?m\b7m&\x8B\xEC?\0 \xE72C\xBD?X]\xBD\x94X\xEC?\0`\xDEq1\n\xBF?\x8C\x9F\xBB3\xB5&\xEC?\0@\x91+g\xC0??\xE7\xEC\xEE\x83\xF5\xEB?\0\xB0\x92\x82\x85G\xC1?\xC1\x96\xDBu\xFD\xC4\xEB?\x000\xCA\xCDn&\xC2?(J\x86\f\x95\xEB?\0P\xC5\xA6\xD7\xC3?,>\xEF\xC5\xE2e\xEB?\03<\xC3\xDF\xC3?\x8B\x88\xC9gH7\xEB?\0\x80zk6\xBA\xC4?J0!K	\xEB?\0\xF0\xD1(9\x93\xC5?~\xEF\xF2\x85\xE8\xDB\xEA?\0\xF0$\xCDj\xC6?\xA2=`1\xAF\xEA?\0\x90f\xEC\xF8@\xC7?\xA7X\xD3?\xE6\x82\xEA?\0\xF0\xF5\xC0\xC8?\x8Bs	\xEF@W\xEA?\0\x80\xF6T)\xE9\xC8?\'K\xAB\x90*,\xEA?\0@\xF86\xBB\xC9?\xD1\xF2\x93\xA0\xEA?\0\0,\xED\x8B\xCA?\x1B<\xDB$\x9F\xD7\xE9?\0\xD0\\Q[\xCB?\x90\xB1\xC7%\xAE\xE9?\0\xC0\xBC\xCCg)\xCC?/\xCE\x97\xF2.\x85\xE9?\0`H\xD55\xF6\xCC?uK\xA4\xEE\xBA\\\xE9?\0\xC0F4\xBD\xC1\xCD?8H\xE7\x9D\xC64\xE9?\0\xE0\xCF\xB8\x8C\xCE?\xE6Rg/O\r\xE9?\0\x90\xC0	U\xCF?\x9D\xD7\xFF\x8ER\xE6\xE8?\0\xB8l\xD0?|\0\xCC\x9F\xCE\xBF\xE8?\0\xD0\x93\xB8q\xD0?\xC3\xBE\xDA\xC0\x99\xE8?\0p\x86\x9Ek\xD4\xD0?\xFB#\xAA\'t\xE8?\0\xD0K3\x876\xD1?\b\x9A\xB3\xAC\0O\xE8?\0H#g\r\x98\xD1?U>e\xE8I*\xE8?\0\x80\xCC\xE0\xFF\xF8\xD1?`\xF4\x95\xE8?\0hc\xD7_Y\xD2?)\xA3\xE0c%\xE2\xE7?\0\xA8	0\xB9\xD2?\xAD\xB5\xDCw\xB3\xBE\xE7?\0`Cr\xD3?\xC2%\x97g\xAA\x9B\xE7?\0\xECm&w\xD3?W\xF2\x07y\xE7?\x000\xAF\xFBO\xD5\xD3?\f\xD6\xDB\xCAV\xE7?\0\xE0/\xE3\xEE2\xD4?k\xB6O\0\xE6?<[B\x91l~<\x95\xB4M\x000\xE6?A]\0H\xEA\xBF\x8D<x\xD4\x94\r\0P\xE6?\xB7\xA5\xD6\x86\xA7\x7F\x8E<\xADoN\x07\0p\xE6?L%Tk\xEA\xFCa<\xAE\xDF\xFE\xFF\x8F\xE6?\xFDYL\'~|\xBC\xBC\xC5c\x07\0\xB0\xE6?\xDA\xDCHh\xC1\x8A\xBC\xF6\xC1\\\0\xD0\xE6?\x93I\x9D?\x83<>\xF6\xEB\xFF\xEF\xE6?S-\xE2\x80~\xBC\x80\x97\x86\0\xE7?Ry	qf\xFF{<\xE9g\xFC\xFF/\xE7?$\x87\xBD&\xE2\0\x8C<j\x81\xDF\xFFO\xE7?\xD2\xF1n\x91n\xBC\x90\x9Cg\0p\xE7?t\x9CT\xCDq\xFCg\xBC5\xC8~\xFA\xFF\x8F\xE7?\x83\xF5\x9E\xC1\xBE\x81<\xE6\xC2 \xFE\xFF\xAF\xE7?ed\xCC)~p\xBC\0\xC9?\xED\xFF\xCF\xE7?\x8B{\br\x80\x80\xBCv&\xE9\xFF\xEF\xE7?\xAE\xF9\x9Dm(\xC0\x8D<\xE8\xA3\x9C\0\xE8?3L\xE5Q\xD2\x7F\x89<\x8F,\x93\x000\xE8?\x81\xF30\xB6\xE9\xFE\x8A\xBC\x9Cs3\0P\xE8?\xBC5ek\xBF\xBF\x89<\xC6\x89B \0p\xE8?u{\xF3e\xBF\x8B\xBCy\xF5\xEB\xFF\x8F\xE8?W\xCB=\xA2n\0\x89\xBC\xDF\xBC"\0\xB0\xE8?\nK\xE08\xDF\0}\xBC\x8A\x1B\f\xE5\xFF\xCF\xE8?\x9F\xFFFq\0\x88\xBCC\x8E\x91\xFC\xFF\xEF\xE8?8pz\xD0{\x81\x83<\xC7_\xFA\0\xE9?\xB4\xDFv\x91>\x89<\xB9{F\x000\xE9?v\x98KN\x80\x7F<o\x07\xEE\xE6\xFFO\xE9?.b\xFF\xD9\xF0~\x8F\xBC\xD1<\xDE\xFFo\xE9?\xBA8&\x96\xAA\x82p\xBC\r\x8AE\xF4\xFF\x8F\xE9?\xEF\xA8d\x91\x1B\x80\x87\xBC>.\x98\xDD\xFF\xAF\xE9?7\x93Z\x8A\xE0@\x87\xBCf\xFBI\xED\xFF\xCF\xE9?\0\xE0\x9B\xC1\b\xCE?<Q\x9C\xF1 \0\xF0\xE9?\n[\x88\'\xAA?\x8A\xBC\xB0E\0\xEA?V\xDAX\x99H\xFFt<\xFA\xF6\xBB\x07\x000\xEA?m+\x8A\xAB\xBE\x8C<y\x97\0P\xEA?0yx\xDD\xCA\xFE\x88<H.\xF5\0p\xEA?\xDB\xAB\xD8=vA\x8F\xBCR3Y\0\x90\xEA?v\xC2\x84\xBF\x8E\xBCK>O*\0\xB0\xEA?_?\xFF<\xFDi\xBC\xD1\xAE\xD7\xFF\xCF\xEA?\xB4p\x90\xE7>\x82\xBCxQ\xEE\xFF\xEF\xEA?\xA3\xDE\xE0>j<[\re\xDB\xFF\xEB?\xB9\n8\xC8Z<W\xCA\xAA\xFE\xFF/\xEB?<#ty\xBC\xDC\xBA\x95\xD9\xFFO\xEB?\x9F*\x86h\xFFy\xBC\x9Ce\x9E$\0p\xEB?>O\x86\xD0E\xFF\x8A<@\x87\xF9\xFF\x8F\xEB?\xF9\xC3\xC2\x96w\xFE|<O\xCB\xD2\xFF\xAF\xEB?\xC4+\xF2\xEE\'\xFFc\xBCE\\A\xD2\xFF\xCF\xEB?!\xEA;\xEE\xB7\xFFl\xBC\xDF	c\xF8\xFF\xEF\xEB?\\\v.\x97A\x81\xBCSv\xB5\xE1\xFF\xEC?j\xB7\x94d\xC1\x8B<\xE3W\xFA\xF1\xFF/\xEC?\xED\xC60\x8D\xEF\xFEd\xBC$\xE4\xBF\xDC\xFFO\xEC?uG\xEC\xBCh?\x84\xBC\xF7\xB9T\xED\xFFo\xEC?\xEC\xE0S\xF0\xA3~\x84<\xD5\x8F\x99\xEB\xFF\x8F\xEC?\xF1\x92\xF9\x8D\x83s<\x9A!%!\0\xB0\xEC?d\x8E\xFDh\xBC\x9CF\x94\xDD\xFF\xCF\xEC?r\xEA\xC7\xBE~\x8E<v\xC4\xFD\xEA\xFF\xEF\xEC?\xFE\x88\x9F\xAD9\xBE\x8E<+\xF8\x9A\0\xED?qZ\xB9\xA8\x91}u<\xF7\r\x000\xED?\xDA\xC7pi\x90\xC1\x89<\xC4y\xEA\xFFO\xED?\f\xFEX\xC57X\xBC\xE5\x87\xDC.\0p\xED?D\xC1M\xD6\x80\x7F\xBC\xAA\x82\xDC!\0\x90\xED?\\\\\xFD\x94\x8F|t\xBC\x83k\xD8\xFF\xAF\xED?~a!\xC5\x7F\x8C<9Gl)\0\xD0\xED?S\xB1\xFF\xB2\x9E\x88<\xF5\x90D\xE5\xFF\xEF\xED?\x89\xCCR\xC6\xD2\0n<\x94\xF6\xAB\xCD\xFF\xEE?\xD2i- @\x83\x7F\xBC\xDD\xC8R\xDB\xFF/\xEE?d\b\x1B\xCA\xC1\0{<\xEFB\xF2\xFFO\xEE?Q\xAB\x94\xB0\xA8\xFFr<^\x8A\xE8\xFFo\xEE?Y\xBE\xEF\xB1s\xF6W\xBC\r\xFF\x9E\0\x90\xEE?\xC8\v^\x8D\x80\x84\xBCD\xA5\xDF\xFF\xAF\xEE?\xB5 C\xD5\0x<\xA1\x7F\0\xD0\xEE?\x92\\V`\xF8P\xBC\xC4\xBC\xBA\x07\0\xF0\xEE?\xE65]D@\x85\xBC\x8Dz\xF5\xFF\xEF?\x91\xEF91\xFBO\xBC\xC7\x8A\xE5\x000\xEF?Us\xF2\xAC\x81\x8A<\x944\x82\xF5\xFFO\xEF?C\xC7\xD7\xD4A?\x8A<kL\xA9\xFC\xFFo\xEF?ux\x98\xF4b\xBCA\xC4\xF9\xE1\xFF\x8F\xEF?K\xE7w\xF4\xD1}w<~\xE3\xE0\xD2\xFF\xAF\xEF?1\xA3|\x9Ao\xBC\x9E\xE4w\0\xD0\xEF?\xB1\xAC\xCEK\xEE\x81q<1\xC3\xE0\xF7\xFF\xEF\xEF?Z\x87p7n\xBCn`e\xF4\xFF\xF0?\xDA\nI\xAD~\x8A\xBCXz\x86\xF3\xFF/\xF0?\xE0\xB2\xFC\xC3i\x7F\x97\xBC\r\xFC\xFD\xFFO\xF0?[\x94\xCB4\xFE\xBF\x97<\x82M\xCD\0p\xF0?\xCBV\xE4\xC0\x83\0\x82<\xE8\xCB\xF2\xF9\xFF\x8F\xF0?u7\xBE\xDF\xFFm\xBCe\xDA\f\0\xB0\xF0?\xEB&\xE6\xAE\x7F?\x91\xBC8\xD3\xA4\0\xD0\xF0?\xF7\x9FHy\xFA}\x80<\xFD\xFD\xDA\xFA\xFF\xEF\xF0?\xC0k\xD6pw\xBC\x96\xFD\xBA\v\0\xF1?b\vm\x84\xD4\x80\x8E<]\xF4\xE5\xFA\xFF/\xF1?\xEF6\xFDd\xFA\xBF\x9D<\xD9\x9A\xD5\r\0P\xF1?\xAEPpw\0\x9A<\x9AU!\0p\xF1?\xEE\xDE\xE3\xE2\xF9\xFD\x8D<&T\'\xFC\xFF\x8F\xF1?sr;\xDC0\0\x91<Y<=\0\xB0\xF1?\x88\x80y\x7F\x99<\xB7\x9E)\xF8\xFF\xCF\xF1?g\x8C\x9F\xAB2\xF9e\xBC\0\xD4\x8A\xF4\xFF\xEF\xF1?\xEB[\xA7\x9D\xBF\x7F\x93<\xA4\x86\x8B\f\0\xF2?"[\xFD\x91k\x80\x9F<C\x85\x000\xF2?3\xBF\x9F\xEB\xC2\xFF\x93<\x84\xF6\xBC\xFF\xFFO\xF2?r..~\xE7v<\xD9!)\xF5\xFFo\xF2?a\f\x7Fv\xBB\xFC\x7F<<:\x93\0\x90\xF2?+A<\xCAr\xBCcU\0\xB0\xF2?\xF23\x82\x80\x92\xBC;R\xFE\xEB\xFF\xCF\xF2?\xF2\xDCO8~\xFF\x88\xBC\x96\xAD\xB8\v\0\xF0\xF2?\xC5A0PQ\xFF\x85\xBC\xAF\xE2z\xFB\xFF\xF3?\x9D(^\x88q\0\x81\xBC\x7F_\xAC\xFE\xFF/\xF3?\xB7\xB7?]\xFF\x91\xBCVg\xA6\f\0P\xF3?\xBD\x82\x8B"\x82\x7F\x95<!\xF7\xFB\0p\xF3?\xCC\xD5\r\xC4\xBA\0\x80<\xB9/Y\xF9\xFF\x8F\xF3?Q\xA7\xB2-\x9D?\x94\xBCB\xD2\xDD\0\xB0\xF3?\xE18vpk\x7F\x85<W\xC9\xB2\xF5\xFF\xCF\xF3?1\xBF:z<\xB4\xB0\xEA\xFF\xEF\xF3?\xB0R\xB1fm\x7F\x98<\xF4\xAF2\0\xF4?$\x85_7\xF8g<)\x8BG\x000\xF4?CQ\xDCr\xE6\x83<c\xB4\x95\xE7\xFFO\xF4?Z\x89\xB2\xB8i\xFF\x89<\xE0u\xE8\xFFo\xF4?T\xF2\xC2\x9B\xB1\xC0\x95\xBC\xE7\xC1o\xEF\xFF\x8F\xF4?r*:\xF2	@\x9B<\xA7\xBE\xE5\xFF\xAF\xF4?E}\r\xBF\xB7\xFF\x94\xBC\xDE\'\0\xD0\xF4?=j\xDCqd\xC0\x99\xBC\xE2>\xF0\0\xF0\xF4?S\x85\v\x89\x7F\x97<\xD1K\xDC\0\xF5?6\xA4fqe`<z\'\x000\xF5?	2#\xCE\xCE\xBF\x96\xBCLp\xDB\xEC\xFFO\xF5?\xD7\xA1r\x89\xBC\xA9T_\xEF\xFFo\xF5?d\xC9\xE6\xBF\x9B<\xE6\0\x90\xF5?\x90\xEF\xAF\x81\xC5~\x88<\x92>\xC9\0\xB0\xF5?\xC0\f\xBF\n\bA\x9F\xBC\xBCI\0\xD0\xF5?)G%\xFB*\x81\x98\xBC\x89z\xB8\xE7\xFF\xEF\xF5?i\xED\x80\xB7~\x94\xBC\x008\xFA\xFEB.\xE6?0g\xC7\x93W\xF3.=\0\0\0\0\0\0\xE0\xBF`UUUUU\xE5\xBF\0\0\0\0\0\xE0?NUY\x99\x99\x99\xE9?z\xA4)UUU\xE5\xBF\xE9EH\x9B[I\xF2\xBF\xC3?&\x8B+\0\xF0?\0\0\0\0\0\xA0\xF6?\0A\xE9\xD4\0\v\xC8\xB9\xF2\x82,\xD6\xBF\x80V7($\xB4\xFA<\0\0\0\0\0\x80\xF6?\0A\x89\xD5\0\v\bX\xBF\xBD\xD1\xD5\xBF \xF7\xE0\xD8\b\xA5\xBD\0\0\0\0\0`\xF6?\0A\xA9\xD5\0\vXEwv\xD5\xBFmP\xB6\xD5\xA4b#\xBD\0\0\0\0\0@\xF6?\0A\xC9\xD5\0\v\xF8-\x87\xAD\xD5\xBF\xD5g\xB0\x9E\xE4\x84\xE6\xBC\0\0\0\0\0 \xF6?\0A\xE9\xD5\0\vxw\x95_\xBE\xD4\xBF\xE0>)\x93i\x1B\xBD\0\0\0\0\0\0\xF6?\0A\x89\xD6\0\v`\xC2\x8Ba\xD4\xBF\xCC\x84LH/\xD8=\0\0\0\0\0\xE0\xF5?\0A\xA9\xD6\0\v\xA8\x86\x860\xD4\xBF:\v\x82\xED\xF3B\xDC<\0\0\0\0\0\xC0\xF5?\0A\xC9\xD6\0\vHiUL\xA6\xD3\xBF`\x94Q\x86\xC6\xB1 =\0\0\0\0\0\xA0\xF5?\0A\xE9\xD6\0\v\x80\x98\x9A\xDDG\xD3\xBF\x92\x80\xC5\xD4MY%=\0\0\0\0\0\x80\xF5?\0A\x89\xD7\0\v \xE1\xBA\xE2\xE8\xD2\xBF\xD8+\xB7\x99{&=\0\0\0\0\0`\xF5?\0A\xA9\xD7\0\v\x88\xDEZ\x89\xD2\xBF?\xB0\xCF\xB6\xCA=\0\0\0\0\0`\xF5?\0A\xC9\xD7\0\v\x88\xDEZ\x89\xD2\xBF?\xB0\xCF\xB6\xCA=\0\0\0\0\0@\xF5?\0A\xE9\xD7\0\vx\xCF\xFBA)\xD2\xBFv\xDAS($Z\xBD\0\0\0\0\0 \xF5?\0A\x89\xD8\0\v\x98i\xC1\x98\xC8\xD1\xBFT\xE7h\xBC\xAF\xBD\0\0\0\0\0\0\xF5?\0A\xA9\xD8\0\v\xA8\xAB\xAB\\g\xD1\xBF\xF0\xA8\x823\xC6=\0\0\0\0\0\xE0\xF4?\0A\xC9\xD8\0\vH\xAE\xF9\x8B\xD1\xBFfZ\xFD\xC4\xA8&\xBD\0\0\0\0\0\xC0\xF4?\0A\xE9\xD8\0\v\x90s\xE2$\xA3\xD0\xBF\xF4~\xEEk\f\xBD\0\0\0\0\0\xA0\xF4?\0A\x89\xD9\0\v\xD0\xB4\x94%@\xD0\xBF\x7F-\xF4\x9E\xB86\xF0\xBC\0\0\0\0\0\xA0\xF4?\0A\xA9\xD9\0\v\xD0\xB4\x94%@\xD0\xBF\x7F-\xF4\x9E\xB86\xF0\xBC\0\0\0\0\0\x80\xF4?\0A\xC9\xD9\0\v@^m\xB9\xCF\xBF\x87<\x99\xAB*W\r=\0\0\0\0\0`\xF4?\0A\xE9\xD9\0\v`\xDC\xCB\xAD\xF0\xCE\xBF$\xAF\x86\x9C\xB7&+=\0\0\0\0\0@\xF4?\0A\x89\xDA\0\v\xF0*n\x07\'\xCE\xBF\xFF?TO/\xBD\0\0\0\0\0 \xF4?\0A\xA9\xDA\0\v\xC0Ok!\\\xCD\xBF\x1Bh\xCA\xBB\x91\xBA!=\0\0\0\0\0\0\xF4?\0A\xC9\xDA\0\v\xA0\x9A\xC7\xF7\x8F\xCC\xBF4\x84\x9FhOy\'=\0\0\0\0\0\0\xF4?\0A\xE9\xDA\0\v\xA0\x9A\xC7\xF7\x8F\xCC\xBF4\x84\x9FhOy\'=\0\0\0\0\0\xE0\xF3?\0A\x89\xDB\0\v\x90-t\x86\xC2\xCB\xBF\x8F\xB7\x8B1\xB0N=\0\0\0\0\0\xC0\xF3?\0A\xA9\xDB\0\v\xC0\x80N\xC9\xF3\xCA\xBFf\x90\xCD?cN\xBA<\0\0\0\0\0\xA0\xF3?\0A\xC9\xDB\0\v\xB0\xE2\xBC#\xCA\xBF\xEA\xC1F\xDCd\x8C%\xBD\0\0\0\0\0\xA0\xF3?\0A\xE9\xDB\0\v\xB0\xE2\xBC#\xCA\xBF\xEA\xC1F\xDCd\x8C%\xBD\0\0\0\0\0\x80\xF3?\0A\x89\xDC\0\vP\xF4\x9CZR\xC9\xBF\xE3\xD4\xC1\xD9\xD1*\xBD\0\0\0\0\0`\xF3?\0A\xA9\xDC\0\v\xD0 e\xA0\x7F\xC8\xBF	\xFA\xDB\x7F\xBF\xBD+=\0\0\0\0\0@\xF3?\0A\xC9\xDC\0\v\xE0\x89\xAB\xC7\xBFXJSr\x90\xDB+=\0\0\0\0\0@\xF3?\0A\xE9\xDC\0\v\xE0\x89\xAB\xC7\xBFXJSr\x90\xDB+=\0\0\0\0\0 \xF3?\0A\x89\xDD\0\v\xD0\xE7\xD6\xC6\xBFf\xE2\xB2\xA3j\xE4\xBD\0\0\0\0\0\0\xF3?\0A\xA9\xDD\0\v\x90\xA7p0\xFF\xC5\xBF9P\x9FC\x9E\xBD\0\0\0\0\0\0\xF3?\0A\xC9\xDD\0\v\x90\xA7p0\xFF\xC5\xBF9P\x9FC\x9E\xBD\0\0\0\0\0\xE0\xF2?\0A\xE9\xDD\0\v\xB0\xA1\xE3\xE5&\xC5\xBF\x8F[\x07\x90\x8B\xDE \xBD\0\0\0\0\0\xC0\xF2?\0A\x89\xDE\0\v\x80\xCBl+M\xC4\xBF<x5a\xC1\f=\0\0\0\0\0\xC0\xF2?\0A\xA9\xDE\0\v\x80\xCBl+M\xC4\xBF<x5a\xC1\f=\0\0\0\0\0\xA0\xF2?\0A\xC9\xDE\0\v\x90 \xFCq\xC3\xBF:T\'M\x86x\xF1<\0\0\0\0\0\x80\xF2?\0A\xE9\xDE\0\v\xF0\xF8R\x95\xC2\xBF\b\xC4q0\x8D$\xBD\0\0\0\0\0`\xF2?\0A\x89\xDF\0\v`/\xD5*\xB7\xC1\xBF\x96\xA3\xA4\x80.\xBD\0\0\0\0\0`\xF2?\0A\xA9\xDF\0\v`/\xD5*\xB7\xC1\xBF\x96\xA3\xA4\x80.\xBD\0\0\0\0\0@\xF2?\0A\xC9\xDF\0\v\x90\xD0|~\xD7\xC0\xBF\xF4[\xE8\x88\x96i\n=\0\0\0\0\0@\xF2?\0A\xE9\xDF\0\v\x90\xD0|~\xD7\xC0\xBF\xF4[\xE8\x88\x96i\n=\0\0\0\0\0 \xF2?\0A\x89\xE0\0\v\xE0\xDB1\x91\xEC\xBF\xBF\xF23\xA3\\Tu%\xBD\0\0\0\0\0\0\xF2?\0A\xAA\xE0\0\v+n\x07\'\xBE\xBF<\0\xF0*,4*=\0\0\0\0\0\0\xF2?\0A\xCA\xE0\0\v+n\x07\'\xBE\xBF<\0\xF0*,4*=\0\0\0\0\0\xE0\xF1?\0A\xE9\xE0\0\v\xC0[\x8FT^\xBC\xBF\xBE_XW\f\xBD\0\0\0\0\0\xC0\xF1?\0A\x89\xE1\0\v\xE0J:m\x92\xBA\xBF\xC8\xAA[\xE859%=\0\0\0\0\0\xC0\xF1?\0A\xA9\xE1\0\v\xE0J:m\x92\xBA\xBF\xC8\xAA[\xE859%=\0\0\0\0\0\xA0\xF1?\0A\xC9\xE1\0\v\xA01\xD6E\xC3\xB8\xBFhV/M)|=\0\0\0\0\0\xA0\xF1?\0A\xE9\xE1\0\v\xA01\xD6E\xC3\xB8\xBFhV/M)|=\0\0\0\0\0\x80\xF1?\0A\x89\xE2\0\v`\xE5\x8A\xD2\xF0\xB6\xBF\xDAs3\xC97\x97&\xBD\0\0\0\0\0`\xF1?\0A\xA9\xE2\0\v ?\x07\x1B\xB5\xBFW^\xC6a[=\0\0\0\0\0`\xF1?\0A\xC9\xE2\0\v ?\x07\x1B\xB5\xBFW^\xC6a[=\0\0\0\0\0@\xF1?\0A\xE9\xE2\0\v\xE0\x1B\x96\xD7A\xB3\xBF\xDF\xF9\xCC\xDA^,=\0\0\0\0\0@\xF1?\0A\x89\xE3\0\v\xE0\x1B\x96\xD7A\xB3\xBF\xDF\xF9\xCC\xDA^,=\0\0\0\0\0 \xF1?\0A\xA9\xE3\0\v\x80\xA3\xEE6e\xB1\xBF	\xA3\x8Fv^|=\0\0\0\0\0\0\xF1?\0A\xC9\xE3\0\v\x80\xC00\n\xAF\xBF\x91\x8E6\x83\x9EY-=\0\0\0\0\0\0\xF1?\0A\xE9\xE3\0\v\x80\xC00\n\xAF\xBF\x91\x8E6\x83\x9EY-=\0\0\0\0\0\xE0\xF0?\0A\x89\xE4\0\v\x80q\xDDB\xAB\xBFLp\xD6\xE5z\x82=\0\0\0\0\0\xE0\xF0?\0A\xA9\xE4\0\v\x80q\xDDB\xAB\xBFLp\xD6\xE5z\x82=\0\0\0\0\0\xC0\xF0?\0A\xC9\xE4\0\v\xC02\xF6Xt\xA7\xBF\xEE\xA1\xF24F\xFC,\xBD\0\0\0\0\0\xC0\xF0?\0A\xE9\xE4\0\v\xC02\xF6Xt\xA7\xBF\xEE\xA1\xF24F\xFC,\xBD\0\0\0\0\0\xA0\xF0?\0A\x89\xE5\0\v\xC0\xFE\xB9\x87\x9E\xA3\xBF\xAA\xFE&\xF5\xB7\xF5<\0\0\0\0\0\xA0\xF0?\0A\xA9\xE5\0\v\xC0\xFE\xB9\x87\x9E\xA3\xBF\xAA\xFE&\xF5\xB7\xF5<\0\0\0\0\0\x80\xF0?\0A\xCA\xE5\0\vx\x9B\x82\x9F\xBF\xE4	~|&\x80)\xBD\0\0\0\0\0\x80\xF0?\0A\xEA\xE5\0\vx\x9B\x82\x9F\xBF\xE4	~|&\x80)\xBD\0\0\0\0\0`\xF0?\0A\x89\xE6\0\v\x80\xD5\x07\x1B\xB9\x97\xBF9\xA6\xFA\x93T\x8D(\xBD\0\0\0\0\0@\xF0?\0A\xAA\xE6\0\v\xFC\xB0\xA8\xC0\x8F\xBF\x9C\xA6\xD3\xF6|\xDF\xBC\0\0\0\0\0@\xF0?\0A\xCA\xE6\0\v\xFC\xB0\xA8\xC0\x8F\xBF\x9C\xA6\xD3\xF6|\xDF\xBC\0\0\0\0\0 \xF0?\0A\xEA\xE6\0\vk*\xE0\x7F\xBF\xE4@\xDA\r?\xE2\xBD\0\0\0\0\0 \xF0?\0A\x8A\xE7\0\vk*\xE0\x7F\xBF\xE4@\xDA\r?\xE2\xBD\0\0\0\0\0\0\xF0?\0A\xBE\xE7\0\v\xF0?\0A\xDD\xE7\0\v\xC0\xEF?\0A\xEA\xE7\0\v\x89u\x80?\xE8+\x9D\x99k\xC7\xBD\0\0\0\0\0\x80\xEF?\0A\x89\xE8\0\v\x80\x93XV \x90?\xD2\xF7\xE2[\xDC#\xBD\0\0\0\0\0@\xEF?\0A\xAA\xE8\0\v\xC9(%I\x98?4\fZ2\xBA\xA0*\xBD\0\0\0\0\0\0\xEF?\0A\xC9\xE8\0\v@\xE7\x89]A\xA0?S\xD7\xF1\\\xC0=\0\0\0\0\0\xC0\xEE?\0A\xEA\xE8\0\v.\xD4\xAEf\xA4?(\xFD\xBDus,\xBD\0\0\0\0\0\x80\xEE?\0A\x89\xE9\0\v\xC0\x9F\xAA\x94\xA8?}&Z\xD0\x95y\xBD\0\0\0\0\0@\xEE?\0A\xA9\xE9\0\v\xC0\xDD\xCDs\xCB\xAC?\x07(\xD8G\xF2h\xBD\0\0\0\0\0 \xEE?\0A\xC9\xE9\0\v\xC0\xC01\xEA\xAE?{;\xC9O>\xBD\0\0\0\0\0\xE0\xED?\0A\xE9\xE9\0\v`F\xD1;\x97\xB1?\x9B\x9E\rV]2%\xBD\0\0\0\0\0\xA0\xED?\0A\x89\xEA\0\v\xE0\xD1\xA7\xF5\xBD\xB3?\xD7N\xDB\xA5^\xC8,=\0\0\0\0\0`\xED?\0A\xA9\xEA\0\v\xA0\x97MZ\xE9\xB5?]<i,\xBD\0\0\0\0\0@\xED?\0A\xC9\xEA\0\v\xC0\xEA\n\xD3\0\xB7?2\xED\x9D\xA9\x8D\xEC<\0\0\0\0\0\0\xED?\0A\xE9\xEA\0\v@Y]^3\xB9?\xDAG\xBD:\\#=\0\0\0\0\0\xC0\xEC?\0A\x89\xEB\0\v`\xAD\x8D\xC8j\xBB?\xE5h\xF7+\x80\x90\xBD\0\0\0\0\0\xA0\xEC?\0A\xA9\xEB\0\v@\xBCX\x88\xBC?\xD3\xACZ\xC6\xD1F&=\0\0\0\0\0`\xEC?\0A\xC9\xEB\0\v \n\x839\xC7\xBE?\xE0E\xE6\xAFh\xC0-\xBD\0\0\0\0\0@\xEC?\0A\xE9\xEB\0\v\xE0\xDB9\x91\xE8\xBF?\xFD\n\xA1O\xD64%\xBD\0\0\0\0\0\0\xEC?\0A\x89\xEC\0\v\xE0\'\x82\x8E\xC1?\xF2\x07-\xCEx\xEF!=\0\0\0\0\0\xE0\xEB?\0A\xA9\xEC\0\v\xF0#~+\xAA\xC1?4\x998D\x8E\xA7,=\0\0\0\0\0\xA0\xEB?\0A\xC9\xEC\0\v\x80\x86\fa\xD1\xC2?\xA1\xB4\x81\xCBl\x9D=\0\0\0\0\0\x80\xEB?\0A\xE9\xEC\0\v\x90\xB0\xFCe\xC3?\x89rK#\xA8/\xC6<\0\0\0\0\0@\xEB?\0A\x89\xED\0\v\xB03\x83=\x91\xC4?x\xB6\xFDTy\x83%=\0\0\0\0\0 \xEB?\0A\xA9\xED\0\v\xB0\xA1\xE4\xE5\'\xC5?\xC7}i\xE5\xE83&=\0\0\0\0\0\xE0\xEA?\0A\xC9\xED\0\v\x8C\xBENW\xC6?x.<,\x8B\xCF=\0\0\0\0\0\xC0\xEA?\0A\xE9\xED\0\vpu\x8B\xF0\xC6?\xE1!\x9C\xE5\x8D%\xBD\0\0\0\0\0\xA0\xEA?\0A\x89\xEE\0\vPD\x85\x8D\x89\xC7?C\x91pf\xBD\0\0\0\0\0`\xEA?\0A\xAA\xEE\0\v9\xEB\xAF\xBE\xC8?\xD1,\xE9\xAAT=\x07\xBD\0\0\0\0\0@\xEA?\0A\xCA\xEE\0\v\xF7\xDCZZ\xC9?o\xFF\xA0X(\xF2\x07=\0\0\0\0\0\0\xEA?\0A\xE9\xEE\0\v\xE0\x8A<\xED\x93\xCA?i!VPCr(\xBD\0\0\0\0\0\xE0\xE9?\0A\x89\xEF\0\v\xD0[W\xD81\xCB?\xAA\xE1\xACN\x8D5\f\xBD\0\0\0\0\0\xC0\xE9?\0A\xA9\xEF\0\v\xE0;8\x87\xD0\xCB?\xB6TY\xC4K-\xBD\0\0\0\0\0\xA0\xE9?\0A\xC9\xEF\0\v\xF0\xC6\xFBo\xCC?\xD2+\x96\xC5r\xEC\xF1\xBC\0\0\0\0\0`\xE9?\0A\xE9\xEF\0\v\x90\xD4\xB0=\xB1\xCD?5\xB0\xF7*\xFF*\xBD\0\0\0\0\0@\xE9?\0A\x89\xF0\0\v\xE7\xFFS\xCE?0\xF4A`\'\xC2<\0\0\0\0\0 \xE9?\0A\xAA\xF0\0\v\xDD\xE4\xAD\xF5\xCE?\x8E\xBBe!\xCA\xBC\0\0\0\0\0\0\xE9?\0A\xC9\xF0\0\v\xB0\xB3l\x99\xCF?0\xDF\f\xCA\xEC\xCB\x1B=\0\0\0\0\0\xC0\xE8?\0A\xE9\xF0\0\vXM`8q\xD0?\x91N\xED\xDB\x9C\xF8<\0\0\0\0\0\xA0\xE8?\0A\x89\xF1\0\v`ag-\xC4\xD0?\xE9\xEA<\x8B\'=\0\0\0\0\0\x80\xE8?\0A\xA9\xF1\0\v\xE8\'\x82\x8E\xD1?\xF0\xA5c!,\xBD\0\0\0\0\0`\xE8?\0A\xC9\xF1\0\v\xF8\xAC\xCB\\k\xD1?\x81\xA5\xF7\xCD\x9A+=\0\0\0\0\0@\xE8?\0A\xE9\xF1\0\vhZc\x99\xBF\xD1?\xB7\xBDGQ\xED\xA6,=\0\0\0\0\0 \xE8?\0A\x89\xF2\0\v\xB8mE\xD2?\xEA\xBAF\xBA\xDE\x87\n=\0\0\0\0\0\xE0\xE7?\0A\xA9\xF2\0\v\x90\xDC|\xF0\xBE\xD2?\xF4PJ\xFA\x9C*=\0\0\0\0\0\xC0\xE7?\0A\xC9\xF2\0\v`\xD3\xE1\xF1\xD3?\xB8<!\xD3z\xE2(\xBD\0\0\0\0\0\xA0\xE7?\0A\xE9\xF2\0\v\xBEvgk\xD3?\xC8w\xF1\xB0\xCDn=\0\0\0\0\0\x80\xE7?\0A\x89\xF3\0\v03wR\xC2\xD3?\\\xBD\xB6T;=\0\0\0\0\0`\xE7?\0A\xA9\xF3\0\v\xE8\xD5#\xB4\xD4?\x9D\xE0\x90\xEC6\xE4\b=\0\0\0\0\0@\xE7?\0A\xC9\xF3\0\v\xC8q\xC2\x8Dq\xD4?u\xD6g	\xCE\'/\xBD\0\0\0\0\0 \xE7?\0A\xE9\xF3\0\v0\x9E\xE0\xC9\xD4?\xA4\xD8\n\x1B\x89 .\xBD\0\0\0\0\0\0\xE7?\0A\x89\xF4\0\v\xA08\x07\xAE"\xD5?Y\xC7d\x81p\xBE.=\0\0\0\0\0\xE0\xE6?\0A\xA9\xF4\0\v\xD0\xC8S\xF7{\xD5?\xEF@]\xEE\xED\xAD=\0\0\0\0\0\xC0\xE6?\0A\xC9\xF4\0\v`Y\xDF\xBD\xD5\xD5?\xDCe\xA4\b*\v\n\xBD\0A\xD8\xF4\0\vP<');
  }
  function getBinarySync(file) {
    return file;
  }
  async function getWasmBinary(binaryFile) {
    return getBinarySync(binaryFile);
  }
  async function instantiateArrayBuffer(binaryFile, imports) {
    try {
      var binary = await getWasmBinary(binaryFile);
      var instance = await WebAssembly.instantiate(binary, imports);
      return instance;
    } catch (reason) {
      err(`failed to asynchronously prepare wasm: ${reason}`);
      abort(reason);
    }
  }
  async function instantiateAsync(binary, binaryFile, imports) {
    return instantiateArrayBuffer(binaryFile, imports);
  }
  function getWasmImports() {
    var imports = { env: wasmImports, wasi_snapshot_preview1: wasmImports };
    return imports;
  }
  async function createWasm() {
    function receiveInstance(instance, module) {
      wasmExports = instance.exports;
      assignWasmExports(wasmExports);
      updateMemoryViews();
      return wasmExports;
    }
    function receiveInstantiationResult(result2) {
      return receiveInstance(result2["instance"]);
    }
    var info = getWasmImports();
    if (Module2["instantiateWasm"]) {
      return new Promise((resolve, reject) => {
        Module2["instantiateWasm"](info, (inst, mod) => {
          resolve(receiveInstance(inst, mod));
        });
      });
    }
    wasmBinaryFile ??= findWasmBinary();
    var result = await instantiateAsync(wasmBinary, wasmBinaryFile, info);
    var exports = receiveInstantiationResult(result);
    return exports;
  }
  class ExitStatus {
    name = "ExitStatus";
    constructor(status) {
      this.message = `Program terminated with exit(${status})`;
      this.status = status;
    }
  }
  var callRuntimeCallbacks = (callbacks) => {
    while (callbacks.length > 0) {
      callbacks.shift()(Module2);
    }
  };
  var onPostRuns = [];
  var addOnPostRun = (cb) => onPostRuns.push(cb);
  var onPreRuns = [];
  var addOnPreRun = (cb) => onPreRuns.push(cb);
  var noExitRuntime = true;
  var getHeapMax = () => 2147483648;
  var alignMemory = (size, alignment) => Math.ceil(size / alignment) * alignment;
  var growMemory = (size) => {
    var oldHeapSize = wasmMemory.buffer.byteLength;
    var pages = (size - oldHeapSize + 65535) / 65536 | 0;
    try {
      wasmMemory.grow(pages);
      updateMemoryViews();
      return 1;
    } catch (e) {
    }
  };
  var _emscripten_resize_heap = (requestedSize) => {
    var oldSize = HEAPU8.length;
    requestedSize >>>= 0;
    var maxHeapSize = getHeapMax();
    if (requestedSize > maxHeapSize) {
      return false;
    }
    for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
      var overGrownHeapSize = oldSize * (1 + 0.2 / cutDown);
      overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
      var newSize = Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536));
      var replacement = growMemory(newSize);
      if (replacement) {
        return true;
      }
    }
    return false;
  };
  for (var base64ReverseLookup = new Uint8Array(123), i = 25; i >= 0; --i) {
    base64ReverseLookup[48 + i] = 52 + i;
    base64ReverseLookup[65 + i] = i;
    base64ReverseLookup[97 + i] = 26 + i;
  }
  base64ReverseLookup[43] = 62;
  base64ReverseLookup[47] = 63;
  {
    if (Module2["noExitRuntime"]) noExitRuntime = Module2["noExitRuntime"];
    if (Module2["print"]) out = Module2["print"];
    if (Module2["printErr"]) err = Module2["printErr"];
    if (Module2["wasmBinary"]) wasmBinary = Module2["wasmBinary"];
    if (Module2["arguments"]) arguments_ = Module2["arguments"];
    if (Module2["thisProgram"]) thisProgram = Module2["thisProgram"];
    if (Module2["preInit"]) {
      if (typeof Module2["preInit"] == "function") Module2["preInit"] = [Module2["preInit"]];
      while (Module2["preInit"].length > 0) {
        Module2["preInit"].shift()();
      }
    }
  }
  var _esat, _lwbgt_calc_batch_ex_v1, _lwbgt_calc_batch_ex_v2, _malloc, _free, __emscripten_stack_restore, __emscripten_stack_alloc, _emscripten_stack_get_current, memory, __indirect_function_table, wasmMemory;
  function assignWasmExports(wasmExports2) {
    _esat = Module2["_esat"] = wasmExports2["esat"];
    _lwbgt_calc_batch_ex_v1 = Module2["_lwbgt_calc_batch_ex_v1"] = wasmExports2["lwbgt_calc_batch_ex_v1"];
    _lwbgt_calc_batch_ex_v2 = Module2["_lwbgt_calc_batch_ex_v2"] = wasmExports2["lwbgt_calc_batch_ex_v2"];
    _malloc = Module2["_malloc"] = wasmExports2["malloc"];
    _free = Module2["_free"] = wasmExports2["free"];
    __emscripten_stack_restore = wasmExports2["_emscripten_stack_restore"];
    __emscripten_stack_alloc = wasmExports2["_emscripten_stack_alloc"];
    _emscripten_stack_get_current = wasmExports2["emscripten_stack_get_current"];
    memory = wasmMemory = wasmExports2["memory"];
    __indirect_function_table = wasmExports2["__indirect_function_table"];
  }
  var wasmImports = { emscripten_resize_heap: _emscripten_resize_heap };
  function run() {
    preRun();
    function doRun() {
      Module2["calledRun"] = true;
      if (ABORT) return;
      initRuntime();
      readyPromiseResolve?.(Module2);
      Module2["onRuntimeInitialized"]?.();
      postRun();
    }
    if (Module2["setStatus"]) {
      Module2["setStatus"]("Running...");
      setTimeout(() => {
        setTimeout(() => Module2["setStatus"](""), 1);
        doRun();
      }, 1);
    } else {
      doRun();
    }
  }
  var wasmExports;
  wasmExports = await createWasm();
  run();
  if (runtimeInitialized) {
    moduleRtn = Module2;
  } else {
    moduleRtn = new Promise((resolve, reject) => {
      readyPromiseResolve = resolve;
      readyPromiseReject = reject;
    });
  }
  ;
  return moduleRtn;
}
var kernel_default = Module;

// node_modules/lwbgt/dist/index.js
async function createLWBGT() {
  return bind(await kernel_default());
}

// src/core/quantities.ts
var toF = (c) => c * 9 / 5 + 32;
var toC = (f) => (f - 32) * 5 / 9;
function heatIndexF(airF, rh) {
  const T = airF;
  const R = rh;
  const simple = (0.5 * (T + 61 + (T - 68) * 1.2 + 0.094 * R) + T) / 2;
  if (simple < 80) return simple;
  const hi = -42.379 + 2.04901523 * T + 10.14333127 * R - 0.22475541 * T * R - 683783e-8 * T * T - 0.05481717 * R * R + 122874e-8 * T * T * R + 85282e-8 * T * R * R - 199e-8 * T * T * R * R;
  if (R < 13 && T >= 80 && T <= 112) return hi - (13 - R) / 4 * Math.sqrt((17 - Math.abs(T - 95)) / 17);
  if (R > 85 && T >= 80 && T <= 87) return hi + (R - 85) / 10 * ((87 - T) / 5);
  return hi;
}
function stullWetBulbC(airC, rh) {
  return airC * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) + Math.atan(airC + rh) - Math.atan(rh - 1.676331) + 391838e-8 * rh ** 1.5 * Math.atan(0.023101 * rh) - 4.686035;
}
function kmaApparentC(airC, rh) {
  const w = stullWetBulbC(airC, rh);
  return -0.2442 + 0.55399 * w + 0.45535 * airC - 22e-4 * w * w + 278e-5 * w * airC + 3;
}
function wbgtFromParts(p, where) {
  if (where === "indoor") return 0.7 * p.wetBulbC + 0.3 * p.globeC;
  if (p.airC === void 0) throw new RangeError("Outdoor WBGT needs the air temperature as well.");
  return 0.7 * p.wetBulbC + 0.2 * p.globeC + 0.1 * p.airC;
}
var WORK_WATTS = {
  light: 180,
  moderate: 300,
  heavy: 415,
  "very-heavy": 520
};
function nioshLimitC(watts, usedToHeat) {
  if (!(watts > 0)) throw new RangeError("The work rate must be above 0 watts.");
  return usedToHeat ? 56.7 - 11.5 * Math.log10(watts) : 59.9 - 14.1 * Math.log10(watts);
}
var wattsFromKcalPerHour = (kcalPerHour) => kcalPerHour * 1.163;

// src/core/estimator.ts
var RANGES = {
  airC: [-40, 60, "Air temperature", "\xB0C"],
  rh: [0, 100, "Humidity", "%"],
  wbgtC: [-10, 50, "WBGT", "\xB0C"],
  globeC: [-40, 100, "Globe temperature", "\xB0C"],
  wetBulbC: [-10, 50, "Wet bulb", "\xB0C"],
  windMs: [0, 60, "Wind", "m/s"],
  solarWm2: [-20, 1400, "Sunlight", "W/m\xB2"],
  pressureHpa: [500, 1100, "Pressure", "hPa"]
};
var HUMID = ["heat_index_f", "kma_apparent_c"];
var AIR = ["air_c", "day_max_air_c", ...HUMID];
var FIELD_AFFECTS = {
  airC: [...AIR, "wbgt_c"],
  rh: [...HUMID, "wbgt_c"],
  wbgtC: ["wbgt_c"],
  globeC: ["globe_c", "wbgt_c"],
  wetBulbC: ["wet_bulb_c", "wbgt_c"],
  windMs: ["wbgt_c"],
  solarWm2: ["wbgt_c"],
  pressureHpa: ["wbgt_c"]
};
var EVERYTHING = [...AIR, "wbgt_c", "wet_bulb_c", "globe_c"];
var MOST_ABOVE_AIR = 5;
var MOST_BELOW_SHADE = 3;
function combine(samples, from) {
  const top = samples.reduce((a, b) => a && a.value >= b.value ? a : b, void 0);
  if (!top) return void 0;
  const mean = samples.reduce((sum, s) => sum + s.value, 0) / samples.length;
  return { ...top, from, count: samples.length, mean };
}
var banded = (value, band) => ({ value, lo: value - band[1], hi: value - band[0] });
async function createEstimator() {
  const kernel = await createLWBGT().catch(() => null);
  const seen = /* @__PURE__ */ new WeakMap();
  function model(place, r) {
    const { airC, rh, windMs, solarWm2, pressureHpa } = r;
    if (airC === void 0 || rh === void 0 || windMs === void 0 || solarWm2 === void 0 || pressureHpa === void 0)
      return null;
    if (!kernel) return null;
    const key = `${place.lat},${place.lon}`;
    const cached = seen.get(r);
    if (cached?.key === key) return cached.result;
    const d = new Date(r.utc);
    const out = kernel.calculate(
      {
        year: d.getUTCFullYear(),
        month: d.getUTCMonth() + 1,
        day: d.getUTCDate(),
        hour: d.getUTCHours(),
        minute: d.getUTCMinutes(),
        // The kernel takes whole hours only, which would put India half an hour out. UTC avoids the question.
        gmt_offset_hours: 0,
        averaging_minutes: 60,
        urban: 0,
        latitude_deg_north: place.lat,
        longitude_deg_east: place.lon,
        solar_w_m2: Math.max(0, solarWm2),
        pressure_hpa: pressureHpa,
        air_temperature_c: airC,
        relative_humidity_percent: rh,
        wind_speed_m_s: windMs,
        wind_height_m: 10,
        vertical_temperature_difference_c: -0.1
      },
      { psychrometric: false }
    );
    const result = out.status !== 0 || !(out.wbgt_c > -100) ? null : { wbgtC: out.wbgt_c, globeC: out.globe_temperature_c, wetBulbC: out.natural_wet_bulb_c };
    seen.set(r, { key, result });
    return result;
  }
  function hour(place, readings, where, clock) {
    const problems = [];
    const clean = readings.map((r) => dropOutOfRange(r, problems));
    const meters = clean.filter((r) => r.from === "meter");
    const estimates = where === "indoor" ? [] : clean.filter((r) => r.from === "estimate");
    const input = { clock, readings, problems };
    const measured = {
      air: combine(meters.flatMap(direct("airC")), "meter"),
      wetBulb: combine(meters.flatMap(direct("wetBulbC")), "meter"),
      globe: combine(meters.flatMap(direct("globeC")), "meter"),
      heatIndexF: combine(meters.flatMap(derived((a, h) => heatIndexF(toF(a), h))), "meter"),
      kmaC: combine(meters.flatMap(derived(kmaApparentC)), "meter"),
      wbgt: combine(
        meters.flatMap((r) => meterWbgt(r, where, problems)),
        "meter"
      )
    };
    const airs = estimates.flatMap((r) => r.airC === void 0 ? [] : [banded(r.airC, AIR_BAND)]);
    const humid = estimates.flatMap(
      (r) => r.airC === void 0 || r.rh === void 0 ? [] : [{ airC: r.airC, rh: r.rh }]
    );
    input.air = measured.air ?? combine(airs, "estimate");
    input.wetBulb = measured.wetBulb;
    input.globe = measured.globe;
    input.heatIndexF = measured.heatIndexF ?? combine(
      humid.map((r) => banded(heatIndexF(toF(r.airC), r.rh), HEAT_INDEX_BAND)),
      "estimate"
    );
    input.kmaC = measured.kmaC ?? combine(
      humid.map((r) => banded(kmaApparentC(r.airC, r.rh), KMA_BAND)),
      "estimate"
    );
    input.wbgt = measured.wbgt;
    const contradiction = problems.some((p) => p.code === "CONTRADICTION");
    if (!input.wbgt && !contradiction) {
      const samples = estimates.flatMap((r) => {
        const m = model(place, r);
        if (!m && hasModelInputs(r))
          problems.push({ code: kernel ? "MODEL_NOT_CONVERGED" : "NO_MODEL", affects: ["wbgt_c"] });
        return m ? [banded(m.wbgtC, wbgtBand(r.windMs, r.solarWm2, m.wbgtC))] : [];
      });
      input.wbgt = combine(samples, "estimate");
    }
    if (where === "indoor" && meters.length === 0)
      problems.push({ code: "INDOOR_NO_READING", affects: EVERYTHING });
    return input;
  }
  return { hour, model, modelAvailable: kernel !== null };
}
var hasModelInputs = (r) => [r.airC, r.rh, r.windMs, r.solarWm2, r.pressureHpa].every((x) => x !== void 0);
function dropOutOfRange(r, problems) {
  const out = { ...r };
  let changed = false;
  for (const field of Object.keys(RANGES)) {
    const x = r[field];
    if (x === void 0) continue;
    const [min, max, label, unit] = RANGES[field];
    if (x >= min && x <= max) continue;
    delete out[field];
    changed = true;
    problems.push({
      code: "OUT_OF_RANGE",
      detail: `${label} ${x} ${unit} is outside ${min} to ${max}.`,
      affects: FIELD_AFFECTS[field]
    });
  }
  return changed ? out : r;
}
var direct = (field) => (r) => {
  const value = r[field];
  const a = r.accuracyC ?? 0;
  return value === void 0 ? [] : [{ value, lo: value - a, hi: value + a }];
};
var derived = (f) => (r) => {
  if (r.airC === void 0 || r.rh === void 0) return [];
  const a = r.accuracyC ?? 0;
  const value = f(r.airC, r.rh);
  return [{ value, lo: Math.min(value, f(r.airC - a, r.rh)), hi: Math.max(value, f(r.airC + a, r.rh)) }];
};
function meterWbgt(r, where, problems) {
  const { wetBulbC, globeC, airC } = r;
  const parts = wetBulbC !== void 0 && globeC !== void 0 && (where === "indoor" || airC !== void 0) ? wbgtFromParts({ wetBulbC, globeC, airC }, where) : void 0;
  const value = r.wbgtC ?? parts;
  if (value === void 0) return [];
  if (airC !== void 0 && value > airC + MOST_ABOVE_AIR) {
    problems.push({
      code: "CONTRADICTION",
      detail: `WBGT ${value.toFixed(1)} \xB0C is more than ${MOST_ABOVE_AIR} \xB0C above the air temperature, ${airC} \xB0C. One of them is wrong.`,
      affects: ["wbgt_c"]
    });
    return [];
  }
  const a = r.accuracyC ?? 0;
  const least = shadeWbgt(r);
  if (least !== void 0 && value + a < least - MOST_BELOW_SHADE) {
    problems.push({
      code: "CONTRADICTION",
      detail: `WBGT ${value.toFixed(1)} \xB0C is too low for air at ${airC} \xB0C and ${r.rh} % humidity, which give about ${least.toFixed(1)} \xB0C even in full shade. One of them is wrong.`,
      affects: ["wbgt_c"]
    });
    return [];
  }
  return [{ value, lo: value - a, hi: value + a }];
}
function shadeWbgt({ airC, rh }) {
  if (airC === void 0 || rh === void 0) return void 0;
  if (airC < -20 || airC > 50 || rh < 5 || rh > 99) return void 0;
  return 0.7 * stullWetBulbC(airC, rh) + 0.3 * airC;
}

// src/core/group.ts
function groupBy(items, key) {
  const out = /* @__PURE__ */ new Map();
  for (const item of items) {
    const k = key(item);
    const list = out.get(k);
    if (list) list.push(item);
    else out.set(k, [item]);
  }
  return out;
}

// src/core/logic.ts
var EPSILON = 1e-9;
var RANK = { not: 0, unknown: 1, may: 2, applied: 3 };
var meets = (op, x, limit) => {
  switch (op) {
    case "gt":
      return x > limit + EPSILON;
    case "gte":
      return x >= limit - EPSILON;
    case "lt":
      return x < limit - EPSILON;
    case "lte":
      return x <= limit + EPSILON;
  }
};
var plain = (state, reasons = []) => ({ state, reasons, capped: false });
var yes = (b) => plain(b ? "applied" : "not");
function compareRange(op, q, limit) {
  const rising = op === "gt" || op === "gte";
  if (meets(op, rising ? q.lo : q.hi, limit)) return { state: "applied" };
  if (meets(op, rising ? q.hi : q.lo, limit))
    return { state: "may", lean: meets(op, q.value, limit) ? "over" : "under" };
  return { state: "not" };
}
function all(parts) {
  return join(parts, (a, b) => RANK[a.state] - RANK[b.state] || leanRank(a) - leanRank(b), 1);
}
function any(parts) {
  return join(parts, (a, b) => RANK[b.state] - RANK[a.state] || leanRank(b) - leanRank(a), -1);
}
var leanRank = (o) => o.lean === "over" ? 1 : 0;
function join(parts, order, tightest) {
  if (parts.length === 0) throw new Error("A rule has an empty list of conditions.");
  const sorted = [...parts].sort(order);
  const top = sorted[0];
  const level = sorted.filter((p) => p.state === top.state && p.lean === top.lean);
  const candidates = level.some((p) => p.margin) || RANK[top.state] < RANK.may ? level : sorted;
  const margin = candidates.flatMap((p) => p.margin ?? []).sort((a, b) => tightest * (a.value - b.value))[0];
  const part = parts.find((p) => p.part)?.part;
  return {
    state: top.state,
    lean: top.lean,
    reasons: [...new Set(sorted.filter((p) => p.state === top.state).flatMap((p) => p.reasons))],
    margin,
    part: top.state === "not" ? void 0 : part,
    capped: level.some((p) => p.capped)
  };
}
function quantityFor(measure, h, s, day2) {
  switch (measure) {
    case "wbgt_c":
      return h.wbgt;
    case "air_c":
      return h.air;
    case "heat_index_f":
      return h.heatIndexF;
    case "kma_apparent_c":
      return h.kmaC;
    case "wet_bulb_c":
      return h.wetBulb;
    case "globe_c":
      return h.globe;
    case "day_max_air_c":
      return s.forecastHighC === void 0 ? day2.max : typed(s.forecastHighC);
  }
}
var typed = (value) => ({
  value,
  lo: value,
  hi: value,
  mean: value,
  from: "typed",
  count: 1
});
function whyMissing(measure, h) {
  const named = [...new Set(h.problems.filter((p) => p.affects.includes(measure)).map((p) => p.code))];
  if (named.length) return named;
  if (h.readings.length === 0) return ["NO_WEATHER"];
  switch (measure) {
    case "wbgt_c":
      return ["NO_WBGT"];
    case "wet_bulb_c":
      return ["NO_WET_BULB"];
    case "globe_c":
      return ["NO_GLOBE"];
    case "heat_index_f":
    case "kma_apparent_c":
      return h.air ? ["NO_HUMIDITY"] : ["NO_WEATHER"];
    default:
      return ["NO_WEATHER"];
  }
}
var inUnit = (measure, unit) => {
  const native = measure === "heat_index_f" ? "F" : "C";
  return native === unit ? (x) => x : unit === "F" ? toF : toC;
};
function aboveCap(measure, limit, unit) {
  if (measure === "wbgt_c") return (unit === "F" ? toC(limit) : limit) > WBGT_CAP_C + EPSILON;
  if (measure === "air_c" || measure === "day_max_air_c")
    return (unit === "F" ? limit : toF(limit)) > AIR_CAP_F + EPSILON;
  return false;
}
function comparison(t, h, s, day2) {
  const q = quantityFor(t.measure, h, s, day2);
  if (!q) {
    const why = whyMissing(t.measure, h);
    return plain("unknown", t.proxy ? ["NEEDS_OFFICIAL_FORECAST", ...why] : why);
  }
  const convert = inUnit(t.measure, t.unit);
  const shift = t.averaging === "hour-mean" ? q.mean - q.value : 0;
  const v = {
    value: convert(q.value + shift),
    lo: convert(q.lo + shift),
    hi: convert(q.hi + shift)
  };
  const out = { ...compareRange(t.op, v, t.value), reasons: [], capped: false };
  const rising = t.op === "gt" || t.op === "gte";
  out.margin = {
    value: rising ? v.value - t.value : t.value - v.value,
    unit: t.unit,
    limit: t.value,
    measure: t.measure
  };
  if (t.measure === "kma_apparent_c") {
    const month = Number(h.clock.date.slice(5, 7));
    if (month < 5 || month > 9) out.reasons.push("KMA_SEASON");
  }
  if (t.averaging === "day-max" && q.from !== "typed" && !day2.complete) {
    const couldChange = rising ? out.state === "not" : out.state !== "not";
    if (couldChange) return { ...out, state: "unknown", lean: void 0, reasons: ["NO_WEATHER"] };
  }
  const proxied = t.proxy !== void 0 && q.from !== "typed";
  if (proxied) out.reasons.push("PROXY");
  const tooHigh = rising && q.from === "estimate" && aboveCap(t.measure, t.value, t.unit);
  if (out.state === "applied" && (proxied || tooHigh)) {
    out.state = "may";
    out.lean = "over";
    out.capped = true;
    if (tooHigh) out.reasons.push("EST_CAP");
  }
  return out;
}
function season(from, to, date) {
  const d = date.slice(5);
  return yes(from <= to ? d >= from && d <= to : d >= from || d <= to);
}
var minutes = (hhmm2) => Number(hhmm2.slice(0, 2)) * 60 + Number(hhmm2.slice(3, 5));
var hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
function clockWindow(from, to, hour) {
  const a = minutes(from);
  const b = minutes(to);
  const windows = a < b ? [[a, b]] : [
    [a, 1440],
    [0, b]
  ];
  for (const [start, end] of windows) {
    const lo = Math.max(start, hour * 60);
    const hi = Math.min(end, hour * 60 + 60);
    if (hi <= lo) continue;
    return hi - lo === 60 ? plain("applied") : { ...plain("applied"), part: { from: hhmm(lo), to: hhmm(hi) } };
  }
  return plain("not");
}
function settingTest(t, s) {
  const parts = [];
  if (t.where) parts.push(yes(t.where.includes(s.where)));
  if (t.work) parts.push(yes(t.work.includes(s.work)));
  if (t.sector) {
    const unclear = t.sectorUnclear?.includes(s.sector) ?? false;
    parts.push(unclear ? plain("unknown", ["SECTOR_UNCLEAR"]) : yes(t.sector.includes(s.sector)));
  }
  if (t.longWork) parts.push(yes(s.longWork));
  if (t.usedToHeat !== void 0) parts.push(yes(t.usedToHeat === s.usedToHeat));
  return all(parts);
}
var scheduleRow = (rows, dry) => dry < (rows[0]?.from ?? 0) - EPSILON ? void 0 : rows.find((r) => dry <= r.to + EPSILON);
function schedule(rows, shadeAbove, h, s) {
  const wet = h.wetBulb;
  const hottest = [h.air, h.globe].filter((q) => q !== void 0).sort((a, b) => b.value - a.value)[0];
  if (!wet) return plain("unknown", whyMissing("wet_bulb_c", h));
  if (!hottest) return plain("unknown", whyMissing("air_c", h));
  const last = rows.at(-1);
  if (hottest.value > last.to + EPSILON) return plain("unknown", ["OUT_OF_SCHEDULE"]);
  const allowance = Math.max(0, (s.outsideShadeWetBulbC ?? 0) - shadeAbove);
  const limitAt = (dry) => {
    const row = scheduleRow(rows, dry);
    return row ? row.maxWetBulb + allowance : dry > last.to ? last.maxWetBulb + allowance : Infinity;
  };
  const limit = limitAt(hottest.value);
  const out = { ...plain("not") };
  if (Number.isFinite(limit))
    out.margin = { value: wet.value - limit, unit: "C", limit, measure: "wet_bulb_c" };
  if (meets("gt", wet.lo, limitAt(hottest.lo))) out.state = "applied";
  else if (meets("gt", wet.hi, limitAt(hottest.hi)))
    Object.assign(out, { state: "may", lean: meets("gt", wet.value, limit) ? "over" : "under" });
  if (out.state !== "not" && s.outsideShadeWetBulbC === void 0) {
    if (out.state === "applied") Object.assign(out, { state: "may", lean: "over", capped: true });
    out.reasons.push("NO_OUTSIDE_WET_BULB");
  }
  if (out.state === "not" && !h.globe && meets("gt", wet.hi, last.maxWetBulb + allowance))
    return { ...out, state: "unknown", reasons: ["NO_GLOBE"] };
  return out;
}
function evaluateTest(t, h, s, day2) {
  if ("all" in t) return all(t.all.map((x) => evaluateTest(x, h, s, day2)));
  if ("any" in t) return any(t.any.map((x) => evaluateTest(x, h, s, day2)));
  if ("measure" in t) return comparison(t, h, s, day2);
  if ("season" in t) return season(t.season.from, t.season.to, h.clock.date);
  if ("clock" in t) return clockWindow(t.clock.from, t.clock.to, h.clock.hour);
  if ("setting" in t) return settingTest(t.setting, s);
  if ("schedule" in t) return schedule(t.schedule, t.shadeAbove, h, s);
  if ("nioshLimit" in t)
    return comparison(
      {
        measure: "wbgt_c",
        op: "gt",
        value: nioshLimitC(WORK_WATTS[s.work], t.nioshLimit === "REL"),
        unit: "C",
        averaging: "hour-mean"
      },
      h,
      s,
      day2
    );
  if ("cannotCheck" in t) return { state: "may", reasons: [t.cannotCheck], capped: true };
  if (s.officialWarning === void 0) return plain("unknown", ["NEEDS_OFFICIAL_WARNING"]);
  return yes(t.in.includes(s.officialWarning));
}
var stateRank = (s) => RANK[s];

// data/rules/cn-2012.json
var cn_2012_default = {
  id: "cn-2012",
  law: "cn",
  country: "CN",
  name: {
    en: "China",
    hi: "\u091A\u0940\u0928"
  },
  instrument: "Administrative Measures on Heatstroke Prevention and Cooling, \u5B89\u76D1\u603B\u5B89\u5065\u30142012\u301589\u53F7",
  authority: "State Administration of Work Safety; Ministry of Health; Ministry of Human Resources and Social Security; All-China Federation of Trade Unions",
  kind: "binding",
  inForce: {
    from: "2012-06-29",
    to: null
  },
  scope: {
    en: "Open-air work in hot weather for any employer.",
    hi: "\u0917\u0930\u094D\u092E \u092E\u094C\u0938\u092E \u092E\u0947\u0902 \u0915\u093F\u0938\u0940 \u092D\u0940 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u093E \u0916\u0941\u0932\u0947 \u092E\u0947\u0902 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u093E \u0915\u093E\u092E\u0964"
  },
  covers: {
    where: [
      "outdoor-sun"
    ],
    reason: {
      en: "Only open-air work is covered by this article.",
      hi: "\u092F\u0939 \u0905\u0928\u0941\u091A\u094D\u091B\u0947\u0926 \u0915\u0947\u0935\u0932 \u0916\u0941\u0932\u0947 \u092E\u0947\u0902 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u093E\u092E \u092A\u0930 \u0939\u0948\u0964"
    }
  },
  legalMeasure: {
    en: "The day's highest temperature as forecast that day by a weather station of prefecture level or above. Not a reading on site.",
    hi: "\u0909\u0938 \u0926\u093F\u0928 \u091C\u093C\u093F\u0932\u093E \u0938\u094D\u0924\u0930 \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u0915\u0947 \u092E\u094C\u0938\u092E \u0915\u0947\u0902\u0926\u094D\u0930 \u0915\u093E \u092A\u0942\u0930\u094D\u0935\u093E\u0928\u0941\u092E\u093E\u0928\u093F\u0924 \u0905\u0927\u093F\u0915\u0924\u092E \u0924\u093E\u092A\u092E\u093E\u0928\u0964 \u092E\u094C\u0915\u0947 \u0915\u0940 \u0930\u0940\u0921\u093F\u0902\u0917 \u0928\u0939\u0940\u0902\u0964"
  },
  clauses: [
    {
      id: "cn-8-1",
      article: "\u5B89\u76D1\u603B\u5B89\u5065\u30142012\u301589\u53F7, Article 8(1)1",
      quote: {
        lang: "zh",
        text: "\u65E5\u6700\u9AD8\u6C14\u6E29\u8FBE\u523040\u2103\u4EE5\u4E0A\uFF0C\u5E94\u5F53\u505C\u6B62\u5F53\u65E5\u5BA4\u5916\u9732\u5929\u4F5C\u4E1A"
      },
      translation: {
        en: "Where the daily maximum temperature reaches 40 \xB0C or more, outdoor open-air work shall stop for that day.",
        hi: "\u0926\u093F\u0928 \u0915\u093E \u0905\u0927\u093F\u0915\u0924\u092E \u0924\u093E\u092A\u092E\u093E\u0928 40 \xB0C \u092F\u093E \u0909\u0938\u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B \u0924\u094B \u0909\u0938 \u0926\u093F\u0928 \u0916\u0941\u0932\u0947 \u092E\u0947\u0902 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u093E \u0915\u093E\u092E \u0930\u094B\u0915\u0928\u093E \u0939\u094B\u0917\u093E\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.tid.gov.hk/archive/english/aboutus/tradecircular/cic/asia/2012/files/ci2012520a.pdf",
        sha256: "1dd39d78f31030726c71095432cf0aae67d926830c75f40478d090e9e26cb722",
        readOn: "2026-12-24",
        file: "cn/tid-hk.pdf"
      },
      when: {
        measure: "day_max_air_c",
        op: "gte",
        value: 40,
        unit: "C",
        averaging: "day-max",
        proxy: "The day's official forecast maximum"
      },
      duty: {
        kind: "stop",
        strength: "required",
        text: {
          en: "stop open-air work for the day",
          hi: "\u0909\u0938 \u0926\u093F\u0928 \u0916\u0941\u0932\u0947 \u0915\u093E \u0915\u093E\u092E \u0930\u094B\u0915\u0928\u093E"
        }
      },
      exceptions: [
        {
          en: "Emergencies: safety of life and property, or the public interest.",
          hi: "\u0906\u092A\u093E\u0924 \u0915\u093E\u092E: \u091C\u093E\u0928-\u092E\u093E\u0932 \u0915\u0940 \u0938\u0941\u0930\u0915\u094D\u0937\u093E \u092F\u093E \u091C\u0928\u0939\u093F\u0924\u0964"
        }
      ],
      support: [
        {
          article: "\u5B89\u76D1\u603B\u5B89\u5065\u30142012\u301589\u53F7, Article 8(1)",
          quote: {
            lang: "zh",
            text: "\u7528\u4EBA\u5355\u4F4D\u5E94\u5F53\u6839\u636E\u5730\u5E02\u7EA7\u4EE5\u4E0A\u6C14\u8C61\u4E3B\u7BA1\u90E8\u95E8\u6240\u5C5E\u6C14\u8C61\u53F0\u5F53\u65E5\u53D1\u5E03\u7684\u9884\u62A5\u6C14\u6E29\uFF0C\u8C03\u6574\u4F5C\u4E1A\u65F6\u95F4\uFF0C\u4F46\u56E0\u4EBA\u8EAB\u8D22\u4EA7\u5B89\u5168\u548C\u516C\u4F17\u5229\u76CA\u9700\u8981\u7D27\u6025\u5904\u7406\u7684\u9664\u5916"
          },
          translation: {
            en: "The employer shall adjust working time according to the forecast temperature issued that day by a weather station of prefecture level or above, except for emergencies involving safety of life or property or the public interest.",
            hi: "\u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0909\u0938 \u0926\u093F\u0928 \u091C\u093C\u093F\u0932\u093E \u0938\u094D\u0924\u0930 \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u0915\u0947 \u092E\u094C\u0938\u092E \u0915\u0947\u0902\u0926\u094D\u0930 \u0915\u0947 \u091C\u093E\u0930\u0940 \u092A\u0942\u0930\u094D\u0935\u093E\u0928\u0941\u092E\u093E\u0928 \u0924\u093E\u092A\u092E\u093E\u0928 \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930 \u0915\u093E\u092E \u0915\u093E \u0938\u092E\u092F \u092C\u0926\u0932\u0947\u0917\u093E; \u091C\u093E\u0928-\u092E\u093E\u0932 \u0915\u0940 \u0938\u0941\u0930\u0915\u094D\u0937\u093E \u0914\u0930 \u091C\u0928\u0939\u093F\u0924 \u0915\u0947 \u0906\u092A\u093E\u0924 \u0915\u093E\u092E \u0907\u0938\u0915\u093E \u0905\u092A\u0935\u093E\u0926 \u0939\u0948\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.tid.gov.hk/archive/english/aboutus/tradecircular/cic/asia/2012/files/ci2012520a.pdf",
            sha256: "1dd39d78f31030726c71095432cf0aae67d926830c75f40478d090e9e26cb722",
            readOn: "2026-12-24",
            file: "cn/tid-hk.pdf"
          }
        },
        {
          article: "\u5B89\u76D1\u603B\u5B89\u5065\u30142012\u301589\u53F7, Article 24",
          quote: {
            lang: "zh",
            text: "\u672C\u529E\u6CD5\u6240\u79F0\u201C\u4EE5\u4E0A\u201D\u6444\u6C0F\u5EA6\uFF08\u2103\uFF09\u542B\u672C\u6570\uFF0C\u201C\u4EE5\u4E0B\u201D\u6444\u6C0F\u5EA6\uFF08\u2103\uFF09\u4E0D\u542B\u672C\u6570\u3002"
          },
          translation: {
            en: 'In these Measures, "\u4EE5\u4E0A" a temperature includes that number and "\u4EE5\u4E0B" a temperature does not.',
            hi: '\u0907\u0928 \u0928\u093F\u092F\u092E\u094B\u0902 \u092E\u0947\u0902 "\u4EE5\u4E0A" \u092E\u0947\u0902 \u0935\u0939 \u0938\u0902\u0916\u094D\u092F\u093E \u0936\u093E\u092E\u093F\u0932 \u0939\u0948 \u0914\u0930 "\u4EE5\u4E0B" \u092E\u0947\u0902 \u0935\u0939 \u0938\u0902\u0916\u094D\u092F\u093E \u0936\u093E\u092E\u093F\u0932 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964',
            status: "machine-drafted"
          },
          source: {
            url: "https://www.tid.gov.hk/archive/english/aboutus/tradecircular/cic/asia/2012/files/ci2012520a.pdf",
            sha256: "1dd39d78f31030726c71095432cf0aae67d926830c75f40478d090e9e26cb722",
            readOn: "2026-12-24",
            file: "cn/tid-hk.pdf"
          }
        }
      ]
    },
    {
      id: "cn-8-2",
      article: "\u5B89\u76D1\u603B\u5B89\u5065\u30142012\u301589\u53F7, Article 8(1)2",
      quote: {
        lang: "zh",
        text: "\u65E5\u6700\u9AD8\u6C14\u6E29\u8FBE\u523037\u2103\u4EE5\u4E0A\u300140\u2103\u4EE5\u4E0B\u65F6\uFF0C\u7528\u4EBA\u5355\u4F4D\u5168\u5929\u5B89\u6392\u52B3\u52A8\u8005\u5BA4\u5916\u9732\u5929\u4F5C\u4E1A\u65F6\u95F4\u7D2F\u8BA1\u4E0D\u5F97\u8D85\u8FC76\u5C0F\u65F6\uFF0C\u8FDE\u7EED\u4F5C\u4E1A\u65F6\u95F4\u4E0D\u5F97\u8D85\u8FC7\u56FD\u5BB6\u89C4\u5B9A\uFF0C\u4E14\u5728\u6C14\u6E29\u6700\u9AD8\u65F6\u6BB53\u5C0F\u65F6\u5185\u4E0D\u5F97\u5B89\u6392\u5BA4\u5916\u9732\u5929\u4F5C\u4E1A"
      },
      translation: {
        en: "Where the daily maximum is 37 \xB0C or more but below 40 \xB0C, outdoor open-air work shall not total more than 6 hours in the day, continuous work shall not exceed the national limit, and no outdoor open-air work shall be arranged in the 3 hours of highest temperature.",
        hi: "\u0926\u093F\u0928 \u0915\u093E \u0905\u0927\u093F\u0915\u0924\u092E \u0924\u093E\u092A\u092E\u093E\u0928 37 \xB0C \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u092A\u0930 40 \xB0C \u0938\u0947 \u0915\u092E \u0939\u094B \u0924\u094B \u0916\u0941\u0932\u0947 \u092E\u0947\u0902 \u0915\u093E\u092E \u092A\u0942\u0930\u0947 \u0926\u093F\u0928 \u092E\u0947\u0902 \u0915\u0941\u0932 6 \u0918\u0902\u091F\u0947 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0928\u0939\u0940\u0902 \u0939\u094B\u0917\u093E, \u0932\u0917\u093E\u0924\u093E\u0930 \u0915\u093E\u092E \u0930\u093E\u0937\u094D\u091F\u094D\u0930\u0940\u092F \u0938\u0940\u092E\u093E \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0928\u0939\u0940\u0902 \u0939\u094B\u0917\u093E, \u0914\u0930 \u0938\u092C\u0938\u0947 \u0917\u0930\u094D\u092E 3 \u0918\u0902\u091F\u094B\u0902 \u092E\u0947\u0902 \u0916\u0941\u0932\u0947 \u092E\u0947\u0902 \u0915\u093E\u092E \u0928\u0939\u0940\u0902 \u0915\u0930\u093E\u092F\u093E \u091C\u093E\u090F\u0917\u093E\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.tid.gov.hk/archive/english/aboutus/tradecircular/cic/asia/2012/files/ci2012520a.pdf",
        sha256: "1dd39d78f31030726c71095432cf0aae67d926830c75f40478d090e9e26cb722",
        readOn: "2026-12-24",
        file: "cn/tid-hk.pdf"
      },
      when: {
        all: [
          {
            measure: "day_max_air_c",
            op: "gte",
            value: 37,
            unit: "C",
            averaging: "day-max",
            proxy: "The day's official forecast maximum"
          },
          {
            measure: "day_max_air_c",
            op: "lt",
            value: 40,
            unit: "C",
            averaging: "day-max",
            proxy: "The day's official forecast maximum"
          }
        ]
      },
      duty: {
        kind: "limit-hours",
        strength: "required",
        maxHours: 6,
        notInHottestHours: 3,
        text: {
          en: "no more than 6 hours of open-air work, and none in the hottest 3 hours",
          hi: "\u0916\u0941\u0932\u0947 \u092E\u0947\u0902 6 \u0918\u0902\u091F\u0947 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0915\u093E\u092E \u0928\u0939\u0940\u0902, \u0914\u0930 \u0938\u092C\u0938\u0947 \u0917\u0930\u094D\u092E 3 \u0918\u0902\u091F\u094B\u0902 \u092E\u0947\u0902 \u092C\u093F\u0932\u094D\u0915\u0941\u0932 \u0928\u0939\u0940\u0902"
        }
      },
      exceptions: [
        {
          en: "Emergencies: safety of life and property, or the public interest.",
          hi: "\u0906\u092A\u093E\u0924 \u0915\u093E\u092E: \u091C\u093E\u0928-\u092E\u093E\u0932 \u0915\u0940 \u0938\u0941\u0930\u0915\u094D\u0937\u093E \u092F\u093E \u091C\u0928\u0939\u093F\u0924\u0964"
        }
      ],
      support: [
        {
          article: "\u5B89\u76D1\u603B\u5B89\u5065\u30142012\u301589\u53F7, Article 8(1)",
          quote: {
            lang: "zh",
            text: "\u7528\u4EBA\u5355\u4F4D\u5E94\u5F53\u6839\u636E\u5730\u5E02\u7EA7\u4EE5\u4E0A\u6C14\u8C61\u4E3B\u7BA1\u90E8\u95E8\u6240\u5C5E\u6C14\u8C61\u53F0\u5F53\u65E5\u53D1\u5E03\u7684\u9884\u62A5\u6C14\u6E29\uFF0C\u8C03\u6574\u4F5C\u4E1A\u65F6\u95F4\uFF0C\u4F46\u56E0\u4EBA\u8EAB\u8D22\u4EA7\u5B89\u5168\u548C\u516C\u4F17\u5229\u76CA\u9700\u8981\u7D27\u6025\u5904\u7406\u7684\u9664\u5916"
          },
          translation: {
            en: "The employer shall adjust working time according to the forecast temperature issued that day by a weather station of prefecture level or above, except for emergencies involving safety of life or property or the public interest.",
            hi: "\u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0909\u0938 \u0926\u093F\u0928 \u091C\u093C\u093F\u0932\u093E \u0938\u094D\u0924\u0930 \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u0915\u0947 \u092E\u094C\u0938\u092E \u0915\u0947\u0902\u0926\u094D\u0930 \u0915\u0947 \u091C\u093E\u0930\u0940 \u092A\u0942\u0930\u094D\u0935\u093E\u0928\u0941\u092E\u093E\u0928 \u0924\u093E\u092A\u092E\u093E\u0928 \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930 \u0915\u093E\u092E \u0915\u093E \u0938\u092E\u092F \u092C\u0926\u0932\u0947\u0917\u093E; \u091C\u093E\u0928-\u092E\u093E\u0932 \u0915\u0940 \u0938\u0941\u0930\u0915\u094D\u0937\u093E \u0914\u0930 \u091C\u0928\u0939\u093F\u0924 \u0915\u0947 \u0906\u092A\u093E\u0924 \u0915\u093E\u092E \u0907\u0938\u0915\u093E \u0905\u092A\u0935\u093E\u0926 \u0939\u0948\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.tid.gov.hk/archive/english/aboutus/tradecircular/cic/asia/2012/files/ci2012520a.pdf",
            sha256: "1dd39d78f31030726c71095432cf0aae67d926830c75f40478d090e9e26cb722",
            readOn: "2026-12-24",
            file: "cn/tid-hk.pdf"
          }
        },
        {
          article: "\u5B89\u76D1\u603B\u5B89\u5065\u30142012\u301589\u53F7, Article 24",
          quote: {
            lang: "zh",
            text: "\u672C\u529E\u6CD5\u6240\u79F0\u201C\u4EE5\u4E0A\u201D\u6444\u6C0F\u5EA6\uFF08\u2103\uFF09\u542B\u672C\u6570\uFF0C\u201C\u4EE5\u4E0B\u201D\u6444\u6C0F\u5EA6\uFF08\u2103\uFF09\u4E0D\u542B\u672C\u6570\u3002"
          },
          translation: {
            en: 'In these Measures, "\u4EE5\u4E0A" a temperature includes that number and "\u4EE5\u4E0B" a temperature does not.',
            hi: '\u0907\u0928 \u0928\u093F\u092F\u092E\u094B\u0902 \u092E\u0947\u0902 "\u4EE5\u4E0A" \u092E\u0947\u0902 \u0935\u0939 \u0938\u0902\u0916\u094D\u092F\u093E \u0936\u093E\u092E\u093F\u0932 \u0939\u0948 \u0914\u0930 "\u4EE5\u4E0B" \u092E\u0947\u0902 \u0935\u0939 \u0938\u0902\u0916\u094D\u092F\u093E \u0936\u093E\u092E\u093F\u0932 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964',
            status: "machine-drafted"
          },
          source: {
            url: "https://www.tid.gov.hk/archive/english/aboutus/tradecircular/cic/asia/2012/files/ci2012520a.pdf",
            sha256: "1dd39d78f31030726c71095432cf0aae67d926830c75f40478d090e9e26cb722",
            readOn: "2026-12-24",
            file: "cn/tid-hk.pdf"
          }
        }
      ]
    },
    {
      id: "cn-8-3",
      article: "\u5B89\u76D1\u603B\u5B89\u5065\u30142012\u301589\u53F7, Article 8(1)3",
      quote: {
        lang: "zh",
        text: "\u65E5\u6700\u9AD8\u6C14\u6E29\u8FBE\u523035\u2103\u4EE5\u4E0A\u300137\u2103\u4EE5\u4E0B\u65F6\uFF0C\u7528\u4EBA\u5355\u4F4D\u5E94\u5F53\u91C7\u53D6\u6362\u73ED\u8F6E\u4F11\u7B49\u65B9\u5F0F\uFF0C\u7F29\u77ED\u52B3\u52A8\u8005\u8FDE\u7EED\u4F5C\u4E1A\u65F6\u95F4\uFF0C\u5E76\u4E14\u4E0D\u5F97\u5B89\u6392\u5BA4\u5916\u9732\u5929\u4F5C\u4E1A\u52B3\u52A8\u8005\u52A0\u73ED\u3002"
      },
      translation: {
        en: "Where the daily maximum is 35 \xB0C or more but below 37 \xB0C, the employer shall shorten continuous work by rotating shifts and rests, and shall not arrange overtime for outdoor open-air workers.",
        hi: "\u0926\u093F\u0928 \u0915\u093E \u0905\u0927\u093F\u0915\u0924\u092E \u0924\u093E\u092A\u092E\u093E\u0928 35 \xB0C \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u092A\u0930 37 \xB0C \u0938\u0947 \u0915\u092E \u0939\u094B \u0924\u094B \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u092A\u093E\u0932\u0940 \u092C\u0926\u0932\u0915\u0930 \u0914\u0930 \u092C\u093E\u0930\u0940-\u092C\u093E\u0930\u0940 \u0938\u0947 \u0906\u0930\u093E\u092E \u0926\u0947\u0915\u0930 \u0932\u0917\u093E\u0924\u093E\u0930 \u0915\u093E\u092E \u0915\u093E \u0938\u092E\u092F \u0918\u091F\u093E\u090F\u0917\u093E, \u0914\u0930 \u0916\u0941\u0932\u0947 \u092E\u0947\u0902 \u0915\u093E\u092E \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u094B\u0902 \u0938\u0947 \u0913\u0935\u0930\u091F\u093E\u0907\u092E \u0928\u0939\u0940\u0902 \u0915\u0930\u093E\u090F\u0917\u093E\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.tid.gov.hk/archive/english/aboutus/tradecircular/cic/asia/2012/files/ci2012520a.pdf",
        sha256: "1dd39d78f31030726c71095432cf0aae67d926830c75f40478d090e9e26cb722",
        readOn: "2026-12-24",
        file: "cn/tid-hk.pdf"
      },
      when: {
        all: [
          {
            measure: "day_max_air_c",
            op: "gte",
            value: 35,
            unit: "C",
            averaging: "day-max",
            proxy: "The day's official forecast maximum"
          },
          {
            measure: "day_max_air_c",
            op: "lt",
            value: 37,
            unit: "C",
            averaging: "day-max",
            proxy: "The day's official forecast maximum"
          }
        ]
      },
      duty: {
        kind: "rotate",
        strength: "required",
        text: {
          en: "rotate workers, shorten continuous work, no overtime",
          hi: "\u092C\u093E\u0930\u0940-\u092C\u093E\u0930\u0940 \u0938\u0947 \u0915\u093E\u092E, \u0932\u0917\u093E\u0924\u093E\u0930 \u0915\u093E\u092E \u0915\u092E, \u0913\u0935\u0930\u091F\u093E\u0907\u092E \u0928\u0939\u0940\u0902"
        }
      },
      exceptions: [
        {
          en: "Emergencies: safety of life and property, or the public interest.",
          hi: "\u0906\u092A\u093E\u0924 \u0915\u093E\u092E: \u091C\u093E\u0928-\u092E\u093E\u0932 \u0915\u0940 \u0938\u0941\u0930\u0915\u094D\u0937\u093E \u092F\u093E \u091C\u0928\u0939\u093F\u0924\u0964"
        }
      ],
      support: [
        {
          article: "\u5B89\u76D1\u603B\u5B89\u5065\u30142012\u301589\u53F7, Article 8(1)",
          quote: {
            lang: "zh",
            text: "\u7528\u4EBA\u5355\u4F4D\u5E94\u5F53\u6839\u636E\u5730\u5E02\u7EA7\u4EE5\u4E0A\u6C14\u8C61\u4E3B\u7BA1\u90E8\u95E8\u6240\u5C5E\u6C14\u8C61\u53F0\u5F53\u65E5\u53D1\u5E03\u7684\u9884\u62A5\u6C14\u6E29\uFF0C\u8C03\u6574\u4F5C\u4E1A\u65F6\u95F4\uFF0C\u4F46\u56E0\u4EBA\u8EAB\u8D22\u4EA7\u5B89\u5168\u548C\u516C\u4F17\u5229\u76CA\u9700\u8981\u7D27\u6025\u5904\u7406\u7684\u9664\u5916"
          },
          translation: {
            en: "The employer shall adjust working time according to the forecast temperature issued that day by a weather station of prefecture level or above, except for emergencies involving safety of life or property or the public interest.",
            hi: "\u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0909\u0938 \u0926\u093F\u0928 \u091C\u093C\u093F\u0932\u093E \u0938\u094D\u0924\u0930 \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u0915\u0947 \u092E\u094C\u0938\u092E \u0915\u0947\u0902\u0926\u094D\u0930 \u0915\u0947 \u091C\u093E\u0930\u0940 \u092A\u0942\u0930\u094D\u0935\u093E\u0928\u0941\u092E\u093E\u0928 \u0924\u093E\u092A\u092E\u093E\u0928 \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930 \u0915\u093E\u092E \u0915\u093E \u0938\u092E\u092F \u092C\u0926\u0932\u0947\u0917\u093E; \u091C\u093E\u0928-\u092E\u093E\u0932 \u0915\u0940 \u0938\u0941\u0930\u0915\u094D\u0937\u093E \u0914\u0930 \u091C\u0928\u0939\u093F\u0924 \u0915\u0947 \u0906\u092A\u093E\u0924 \u0915\u093E\u092E \u0907\u0938\u0915\u093E \u0905\u092A\u0935\u093E\u0926 \u0939\u0948\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.tid.gov.hk/archive/english/aboutus/tradecircular/cic/asia/2012/files/ci2012520a.pdf",
            sha256: "1dd39d78f31030726c71095432cf0aae67d926830c75f40478d090e9e26cb722",
            readOn: "2026-12-24",
            file: "cn/tid-hk.pdf"
          }
        },
        {
          article: "\u5B89\u76D1\u603B\u5B89\u5065\u30142012\u301589\u53F7, Article 24",
          quote: {
            lang: "zh",
            text: "\u672C\u529E\u6CD5\u6240\u79F0\u201C\u4EE5\u4E0A\u201D\u6444\u6C0F\u5EA6\uFF08\u2103\uFF09\u542B\u672C\u6570\uFF0C\u201C\u4EE5\u4E0B\u201D\u6444\u6C0F\u5EA6\uFF08\u2103\uFF09\u4E0D\u542B\u672C\u6570\u3002"
          },
          translation: {
            en: 'In these Measures, "\u4EE5\u4E0A" a temperature includes that number and "\u4EE5\u4E0B" a temperature does not.',
            hi: '\u0907\u0928 \u0928\u093F\u092F\u092E\u094B\u0902 \u092E\u0947\u0902 "\u4EE5\u4E0A" \u092E\u0947\u0902 \u0935\u0939 \u0938\u0902\u0916\u094D\u092F\u093E \u0936\u093E\u092E\u093F\u0932 \u0939\u0948 \u0914\u0930 "\u4EE5\u4E0B" \u092E\u0947\u0902 \u0935\u0939 \u0938\u0902\u0916\u094D\u092F\u093E \u0936\u093E\u092E\u093F\u0932 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964',
            status: "machine-drafted"
          },
          source: {
            url: "https://www.tid.gov.hk/archive/english/aboutus/tradecircular/cic/asia/2012/files/ci2012520a.pdf",
            sha256: "1dd39d78f31030726c71095432cf0aae67d926830c75f40478d090e9e26cb722",
            readOn: "2026-12-24",
            file: "cn/tid-hk.pdf"
          }
        }
      ]
    }
  ],
  notes: [
    "The rule runs on the official forecast issued that day. A temperature that was reached is only a stand-in for it, so without the typed forecast the strongest answer is 'may apply'.",
    "Article 24 settles the edges: \u4EE5\u4E0A includes the number and \u4EE5\u4E0B does not.",
    "Article 8(3) also bars pregnant women and minors from open-air work on days of 35 \xB0C or more, and Article 8(4) bars cutting pay for heat stoppages. Both are noted, not evaluated.",
    "Read in the copy published by Hong Kong's Trade and Industry Department.",
    "Provinces may set detailed rules (Article 22). We have not read them."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/cn-2012.json",
    lawyerReviewed: false
  }
};

// data/rules/es-2023.json
var es_2023_default = {
  id: "es-2023",
  law: "es",
  country: "ES",
  name: {
    en: "Spain",
    hi: "\u0938\u094D\u092A\u0947\u0928"
  },
  instrument: "Real Decreto 486/1997, disposici\xF3n adicional \xFAnica (added by Real Decreto-ley 4/2023)",
  authority: "Government of Spain",
  kind: "binding",
  inForce: {
    from: "2023-05-13",
    to: null
  },
  scope: {
    en: "Open-air work, and workplaces that cannot be closed because of what is done there.",
    hi: "\u0916\u0941\u0932\u0947 \u092E\u0947\u0902 \u0915\u093E\u092E, \u0914\u0930 \u0910\u0938\u0947 \u0915\u093E\u0930\u094D\u092F\u0938\u094D\u0925\u0932 \u091C\u093F\u0928\u094D\u0939\u0947\u0902 \u0915\u093E\u092E \u0915\u0940 \u0935\u091C\u0939 \u0938\u0947 \u092C\u0902\u0926 \u0928\u0939\u0940\u0902 \u0915\u093F\u092F\u093E \u091C\u093E \u0938\u0915\u0924\u093E\u0964"
  },
  covers: {
    where: [
      "outdoor-sun"
    ],
    reason: {
      en: "This provision is for open-air work.",
      hi: "\u092F\u0939 \u092A\u094D\u0930\u093E\u0935\u0927\u093E\u0928 \u0916\u0941\u0932\u0947 \u0915\u0947 \u0915\u093E\u092E \u0915\u0947 \u0932\u093F\u090F \u0939\u0948\u0964"
    }
  },
  legalMeasure: {
    en: "The official weather warning level, from the state agency AEMET or a regional service. No temperature.",
    hi: "\u0938\u0930\u0915\u093E\u0930\u0940 \u092E\u094C\u0938\u092E \u091A\u0947\u0924\u093E\u0935\u0928\u0940 \u0915\u093E \u0938\u094D\u0924\u0930, AEMET \u092F\u093E \u0915\u094D\u0937\u0947\u0924\u094D\u0930\u0940\u092F \u0938\u0947\u0935\u093E \u0938\u0947\u0964 \u0915\u094B\u0908 \u0924\u093E\u092A\u092E\u093E\u0928 \u0928\u0939\u0940\u0902\u0964"
  },
  clauses: [
    {
      id: "es-da-3",
      article: "Real Decreto 486/1997, disposici\xF3n adicional \xFAnica, 3",
      quote: {
        lang: "es",
        text: "En el supuesto en el que se emita por la Agencia Estatal de Meteorolog\xEDa o, en su caso, el \xF3rgano auton\xF3mico correspondiente en el caso de las comunidades aut\xF3nomas que cuenten con dicho servicio, un aviso de fen\xF3menos meteorol\xF3gicos adversos de nivel naranja o rojo, y las medidas preventivas anteriores no garanticen la protecci\xF3n de las personas trabajadoras, resultar\xE1 obligatoria la adaptaci\xF3n de las condiciones de trabajo, incluida la reducci\xF3n o modificaci\xF3n de las horas de desarrollo de la jornada prevista."
      },
      translation: {
        en: "If the State Meteorological Agency, or the regional body where one exists, issues an orange or red warning of adverse weather, and the preventive measures above do not guarantee the protection of the workers, it shall be obligatory to adapt the working conditions, including reducing or changing the hours of the planned working day.",
        hi: "\u0905\u0917\u0930 \u0930\u093E\u091C\u094D\u092F \u092E\u094C\u0938\u092E \u090F\u091C\u0947\u0902\u0938\u0940, \u092F\u093E \u091C\u0939\u093E\u0901 \u0915\u094D\u0937\u0947\u0924\u094D\u0930\u0940\u092F \u0928\u093F\u0915\u093E\u092F \u0939\u094B \u0935\u0939\u093E\u0901 \u0935\u0939, \u0916\u0930\u093E\u092C \u092E\u094C\u0938\u092E \u0915\u0940 \u0928\u093E\u0930\u0902\u0917\u0940 \u092F\u093E \u0932\u093E\u0932 \u091A\u0947\u0924\u093E\u0935\u0928\u0940 \u091C\u093E\u0930\u0940 \u0915\u0930\u0947 \u0914\u0930 \u090A\u092A\u0930 \u0915\u0947 \u092C\u091A\u093E\u0935 \u0915\u0947 \u0909\u092A\u093E\u092F \u0915\u093E\u092E\u0917\u093E\u0930\u094B\u0902 \u0915\u0940 \u0938\u0941\u0930\u0915\u094D\u0937\u093E \u092A\u0915\u094D\u0915\u0940 \u0928 \u0915\u0930\u0947\u0902, \u0924\u094B \u0915\u093E\u092E \u0915\u0940 \u0936\u0930\u094D\u0924\u0947\u0902 \u092C\u0926\u0932\u0928\u093E \u0905\u0928\u093F\u0935\u093E\u0930\u094D\u092F \u0939\u094B\u0917\u093E, \u091C\u093F\u0938\u092E\u0947\u0902 \u0924\u092F \u0915\u093E\u092E\u0915\u093E\u091C\u0940 \u0926\u093F\u0928 \u0915\u0947 \u0918\u0902\u091F\u0947 \u0918\u091F\u093E\u0928\u093E \u092F\u093E \u092C\u0926\u0932\u0928\u093E \u0936\u093E\u092E\u093F\u0932 \u0939\u0948\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.boe.es/buscar/act.php?id=BOE-A-1997-8669",
        sha256: "bdd2ac9f82265bdd9c528b676f756028f4c42e5f37b934550d845a4a1bb8c9e9",
        readOn: "2026-12-24",
        file: "es-api/rd486.xml"
      },
      when: {
        all: [
          {
            given: "official_warning",
            in: [
              "orange",
              "red"
            ]
          },
          {
            cannotCheck: "OTHER_MEASURES"
          }
        ]
      },
      duty: {
        kind: "adapt",
        strength: "required",
        text: {
          en: "adapt the work, with shorter or changed hours",
          hi: "\u0915\u093E\u092E \u092C\u0926\u0932\u0928\u093E, \u0918\u0902\u091F\u0947 \u0918\u091F\u093E\u0928\u093E \u092F\u093E \u092C\u0926\u0932\u0928\u093E"
        }
      },
      exceptions: []
    }
  ],
  notes: [
    'Two conditions must hold: an orange or red warning, and other measures that do not guarantee protection. Only the first can be checked here, so the answer is never more than "may have applied". The hours a warning covers are not known here either.',
    "Paragraph 2 also requires certain tasks to be barred in the worst hours where protection cannot be guaranteed otherwise. It gives no number."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/es-2023.json",
    lawyerReviewed: false
  }
};

// data/rules/in-1998.json
var in_1998_default = {
  id: "in-1998",
  law: "in",
  country: "IN",
  name: {
    en: "India, central rules",
    hi: "\u092D\u093E\u0930\u0924, \u0915\u0947\u0902\u0926\u094D\u0930\u0940\u092F \u0928\u093F\u092F\u092E"
  },
  instrument: "Building and Other Construction Workers (Regulation of Employment and Conditions of Service) Central Rules, 1998",
  authority: "Government of India, Ministry of Labour",
  kind: "binding",
  inForce: {
    from: "1998-11-19",
    to: "2026-05-07"
  },
  scope: {
    en: "Building and construction work where the central government is the authority. States have their own rules, which we have not read.",
    hi: "\u092D\u0935\u0928 \u0914\u0930 \u0928\u093F\u0930\u094D\u092E\u093E\u0923 \u0915\u093E \u0935\u0939 \u0915\u093E\u092E \u091C\u0939\u093E\u0901 \u0915\u0947\u0902\u0926\u094D\u0930 \u0938\u0930\u0915\u093E\u0930 \u092A\u094D\u0930\u093E\u0927\u093F\u0915\u093E\u0930\u0940 \u0939\u0948\u0964 \u0930\u093E\u091C\u094D\u092F\u094B\u0902 \u0915\u0947 \u0905\u092A\u0928\u0947 \u0928\u093F\u092F\u092E \u0939\u0948\u0902, \u091C\u094B \u0939\u092E\u0928\u0947 \u0928\u0939\u0940\u0902 \u092A\u0922\u093C\u0947\u0964"
  },
  legalMeasure: {
    en: "Temperature inside an excavation or tunnelling chamber, read once an hour by dry and wet bulb.",
    hi: "\u0916\u0941\u0926\u093E\u0908 \u092F\u093E \u0938\u0941\u0930\u0902\u0917 \u0915\u0947 \u0915\u0915\u094D\u0937 \u0915\u0947 \u0905\u0902\u0926\u0930 \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928, \u0939\u0930 \u0918\u0902\u091F\u0947 \u0938\u0942\u0916\u0947 \u0914\u0930 \u0917\u0940\u0932\u0947 \u092C\u0932\u094D\u092C \u0938\u0947\u0964"
  },
  clauses: [
    {
      id: "in-1998-165",
      article: "Building and Other Construction Workers Central Rules, 1998, rule 165 (copy at Indian Kanoon)",
      quote: {
        lang: "en",
        text: "the temperature in any working chamber at an excavation or tunnelling work where building workers are employed does not exceed twenty-nine degree centigrade"
      },
      translation: {
        en: "the temperature in any working chamber at an excavation or tunnelling work where building workers are employed does not exceed twenty-nine degree centigrade",
        hi: "\u0916\u0941\u0926\u093E\u0908 \u092F\u093E \u0938\u0941\u0930\u0902\u0917 \u0915\u0947 \u0915\u093E\u092E \u0915\u0947 \u091C\u093F\u0938 \u0915\u0915\u094D\u0937 \u092E\u0947\u0902 \u092D\u0935\u0928 \u0915\u093E\u092E\u0917\u093E\u0930 \u0932\u0917\u0947 \u0939\u094B\u0902 \u0935\u0939\u093E\u0901 \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928 \u0909\u0928\u0924\u0940\u0938 \u0921\u093F\u0917\u094D\u0930\u0940 \u0938\u0947\u0902\u091F\u0940\u0917\u094D\u0930\u0947\u0921 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0928 \u0939\u094B\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://indiankanoon.org/doc/49335675/",
        sha256: "8905b46019b4dbcc34b6d81e0c1c5c53d34d59aeff1e3d384ac7fffe16f09960",
        readOn: "2026-12-24",
        file: "in-bocw/bocw-central-rules-1998-indiankanoon.txt"
      },
      when: null,
      duty: {
        kind: "limit-exceeded",
        strength: "required",
        text: {
          en: "keep tunnel and excavation chambers at 29 \xB0C or below",
          hi: "\u0938\u0941\u0930\u0902\u0917 \u0914\u0930 \u0916\u0941\u0926\u093E\u0908 \u0915\u0947 \u0915\u0915\u094D\u0937 \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928 29 \xB0C \u092F\u093E \u0909\u0938\u0938\u0947 \u0915\u092E \u0930\u0916\u0928\u093E"
        }
      },
      exceptions: []
    }
  ],
  notes: [
    "Rule 165 is the only working temperature in this text. It is for tunnel and excavation chambers, so it is quoted and not evaluated for work in the sun.",
    "The whole text was searched for heat, sun, temperature, climate, thermal and shade. No limit for work in the open was found.",
    "Read at Indian Kanoon, which is not an official publisher.",
    "The 2026 central rules replaced these on 8 May 2026."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/in-1998.json",
    lawyerReviewed: false
  }
};

// data/rules/in-2026.json
var in_2026_default = {
  id: "in-2026",
  law: "in",
  country: "IN",
  name: {
    en: "India, central rules",
    hi: "\u092D\u093E\u0930\u0924, \u0915\u0947\u0902\u0926\u094D\u0930\u0940\u092F \u0928\u093F\u092F\u092E"
  },
  instrument: "Occupational Safety, Health and Working Conditions (Central) Rules, 2026, G.S.R. 345(E)",
  authority: "Government of India, Ministry of Labour and Employment",
  kind: "binding",
  inForce: {
    from: "2026-05-08",
    to: null
  },
  scope: {
    en: "Building and construction work where the central government is the authority. States make their own rules, which we have not read.",
    hi: "\u092D\u0935\u0928 \u0914\u0930 \u0928\u093F\u0930\u094D\u092E\u093E\u0923 \u0915\u093E \u0935\u0939 \u0915\u093E\u092E \u091C\u0939\u093E\u0901 \u0915\u0947\u0902\u0926\u094D\u0930 \u0938\u0930\u0915\u093E\u0930 \u092A\u094D\u0930\u093E\u0927\u093F\u0915\u093E\u0930\u0940 \u0939\u0948\u0964 \u0930\u093E\u091C\u094D\u092F \u0905\u092A\u0928\u0947 \u0928\u093F\u092F\u092E \u092C\u0928\u093E\u0924\u0947 \u0939\u0948\u0902, \u091C\u094B \u0939\u092E\u0928\u0947 \u0928\u0939\u0940\u0902 \u092A\u0922\u093C\u0947\u0964"
  },
  legalMeasure: {
    en: "Nothing is measured: the rule names no temperature and no index.",
    hi: "\u0915\u0941\u091B \u0928\u093E\u092A\u0928\u093E \u0924\u092F \u0928\u0939\u0940\u0902: \u0928\u093F\u092F\u092E \u092E\u0947\u0902 \u0928 \u0915\u094B\u0908 \u0924\u093E\u092A\u092E\u093E\u0928 \u0939\u0948, \u0928 \u0915\u094B\u0908 \u0938\u0942\u091A\u0915\u093E\u0902\u0915\u0964"
  },
  clauses: [
    {
      id: "in-31-vii",
      article: "Occupational Safety, Health and Working Conditions (Central) Rules, 2026, rule 31(vii), gazette page 163",
      quote: {
        lang: "en",
        text: "where part of the risk arises from the metabolic heat produced during work or from direct exposure to sunlight and high outdoor air temperatures, and when other methods of eliminating the risk are impracticable, a work-rest cycle for exposed employees, preferably in a shaded, cooler resting space shall be provided to allow the employee to recover"
      },
      translation: {
        en: "where part of the risk arises from the metabolic heat produced during work or from direct exposure to sunlight and high outdoor air temperatures, and when other methods of eliminating the risk are impracticable, a work-rest cycle for exposed employees, preferably in a shaded, cooler resting space shall be provided to allow the employee to recover",
        hi: "\u091C\u0939\u093E\u0901 \u091C\u094B\u0916\u093F\u092E \u0915\u093E \u0915\u0941\u091B \u0939\u093F\u0938\u094D\u0938\u093E \u0915\u093E\u092E \u0938\u0947 \u0936\u0930\u0940\u0930 \u092E\u0947\u0902 \u092C\u0928\u0928\u0947 \u0935\u093E\u0932\u0940 \u0917\u0930\u094D\u092E\u0940 \u0938\u0947, \u092F\u093E \u0938\u0940\u0927\u0940 \u0927\u0942\u092A \u0914\u0930 \u092C\u093E\u0939\u0930 \u0915\u0947 \u090A\u0901\u091A\u0947 \u0924\u093E\u092A\u092E\u093E\u0928 \u0938\u0947 \u0906\u0924\u093E \u0939\u094B, \u0914\u0930 \u091C\u094B\u0916\u093F\u092E \u0939\u091F\u093E\u0928\u0947 \u0915\u0947 \u0926\u0942\u0938\u0930\u0947 \u0924\u0930\u0940\u0915\u0947 \u0935\u094D\u092F\u093E\u0935\u0939\u093E\u0930\u093F\u0915 \u0928 \u0939\u094B\u0902, \u0935\u0939\u093E\u0901 \u0910\u0938\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u093F\u092F\u094B\u0902 \u0915\u0947 \u0932\u093F\u090F \u0915\u093E\u092E \u0914\u0930 \u0906\u0930\u093E\u092E \u0915\u093E \u091A\u0915\u094D\u0930 \u0930\u0916\u093E \u091C\u093E\u090F\u0917\u093E, \u0939\u094B \u0938\u0915\u0947 \u0924\u094B \u091B\u093E\u092F\u093E\u0926\u093E\u0930 \u0914\u0930 \u0920\u0902\u0921\u0940 \u091C\u0917\u0939 \u092E\u0947\u0902, \u0924\u093E\u0915\u093F \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940 \u0938\u0901\u092D\u0932 \u0938\u0915\u0947\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://prsindia.org/files/bills_acts/bills_parliament/2026/Occupational_Safety_Rules,%202026.pdf",
        sha256: "708fc0fb3f70c9037ee38b756c0c1b80c73a486b7d55c5f6543894c04bcbf77f",
        readOn: "2026-12-24",
        file: "in/osh-central-rules-2026.pdf"
      },
      when: null,
      duty: {
        kind: "rest",
        strength: "required",
        text: {
          en: "provide a work-rest cycle; no temperature and no minutes are given",
          hi: "\u0915\u093E\u092E \u0914\u0930 \u0906\u0930\u093E\u092E \u0915\u093E \u091A\u0915\u094D\u0930 \u0930\u0916\u0928\u093E; \u0928 \u0924\u093E\u092A\u092E\u093E\u0928 \u0926\u093F\u092F\u093E \u0939\u0948, \u0928 \u092E\u093F\u0928\u091F"
        }
      },
      exceptions: [
        {
          en: "Applies when other ways of removing the risk are impracticable.",
          hi: "\u0924\u092C \u0932\u093E\u0917\u0942 \u091C\u092C \u091C\u094B\u0916\u093F\u092E \u0939\u091F\u093E\u0928\u0947 \u0915\u0947 \u0926\u0942\u0938\u0930\u0947 \u0924\u0930\u0940\u0915\u0947 \u0935\u094D\u092F\u093E\u0935\u0939\u093E\u0930\u093F\u0915 \u0928 \u0939\u094B\u0902\u0964"
        }
      ],
      support: [
        {
          article: "Occupational Safety, Health and Working Conditions (Central) Rules, 2026, rule 31(iv), gazette page 162",
          quote: {
            lang: "en",
            text: "whenever heat stress, cold or wet conditions are such that they can lead to impairment of health or extreme discomfort, preventive measures are taken, such as-"
          },
          translation: {
            en: "whenever heat stress, cold or wet conditions are such that they can lead to impairment of health or extreme discomfort, preventive measures are taken, such as-",
            hi: "\u091C\u092C \u092D\u0940 \u0917\u0930\u094D\u092E\u0940, \u0920\u0902\u0921 \u092F\u093E \u0928\u092E\u0940 \u0915\u0940 \u0938\u094D\u0925\u093F\u0924\u093F \u0910\u0938\u0940 \u0939\u094B \u0915\u093F \u0938\u0947\u0939\u0924 \u092C\u093F\u0917\u0921\u093C \u0938\u0915\u0924\u0940 \u0939\u094B \u092F\u093E \u092C\u0939\u0941\u0924 \u0924\u0915\u0932\u0940\u092B\u093C \u0939\u094B \u0938\u0915\u0924\u0940 \u0939\u094B, \u0924\u094B \u092C\u091A\u093E\u0935 \u0915\u0947 \u0909\u092A\u093E\u092F \u0915\u093F\u090F \u091C\u093E\u090F\u0901\u0917\u0947, \u091C\u0948\u0938\u0947",
            status: "machine-drafted"
          },
          source: {
            url: "https://prsindia.org/files/bills_acts/bills_parliament/2026/Occupational_Safety_Rules,%202026.pdf",
            sha256: "708fc0fb3f70c9037ee38b756c0c1b80c73a486b7d55c5f6543894c04bcbf77f",
            readOn: "2026-12-24",
            file: "in/osh-central-rules-2026.pdf"
          }
        }
      ]
    }
  ],
  notes: [
    "Rule 31(vii) asks for a work-rest cycle but gives no temperature, no index and no minutes, so there is nothing to evaluate hour by hour.",
    "Rule 31(iv) asks for preventive measures whenever heat stress can harm health, also without a number.",
    "Read at PRS Legislative Research, which hosts a copy of the gazette."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/in-2026.json",
    lawyerReviewed: false
  }
};

// data/rules/in-ga-factories.json
var in_ga_factories_default = {
  id: "in-ga-factories",
  law: "in-ga",
  country: "IN",
  name: {
    en: "Goa (factories)",
    hi: "\u0917\u094B\u0935\u093E (\u0915\u093E\u0930\u0916\u093E\u0928\u0947)"
  },
  instrument: "Goa Factories Rules, 1985, rule 24",
  authority: "Government of Goa",
  kind: "state-unconfirmed",
  inForce: {
    from: null,
    to: null
  },
  scope: {
    en: "Work-rooms of factories in Goa. Whether this rule still stands after the Factories Act was replaced on 21 November 2025 is not confirmed.",
    hi: "\u0917\u094B\u0935\u093E \u0915\u0947 \u0915\u093E\u0930\u0916\u093E\u0928\u094B\u0902 \u0915\u0947 \u0915\u093E\u092E \u0915\u0947 \u0915\u092E\u0930\u0947\u0964 21 \u0928\u0935\u0902\u092C\u0930 2025 \u0915\u094B \u0915\u093E\u0930\u0916\u093E\u0928\u093E \u0905\u0927\u093F\u0928\u093F\u092F\u092E \u092C\u0926\u0932\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u092F\u0939 \u0928\u093F\u092F\u092E \u0932\u093E\u0917\u0942 \u0939\u0948 \u092F\u093E \u0928\u0939\u0940\u0902, \u0907\u0938\u0915\u0940 \u092A\u0941\u0937\u094D\u091F\u093F \u0928\u0939\u0940\u0902 \u0939\u0941\u0908\u0964"
  },
  covers: {
    where: [
      "indoor"
    ],
    reason: {
      en: "Reads a wet bulb inside a factory room. A room cannot be estimated from weather.",
      hi: "\u092F\u0939 \u0915\u093E\u0930\u0916\u093E\u0928\u0947 \u0915\u0947 \u0915\u092E\u0930\u0947 \u0915\u0947 \u0905\u0902\u0926\u0930 \u0915\u093E \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0926\u0947\u0916\u0924\u093E \u0939\u0948\u0964 \u0915\u092E\u0930\u0947 \u0915\u093E \u0905\u0928\u0941\u092E\u093E\u0928 \u092E\u094C\u0938\u092E \u0938\u0947 \u0928\u0939\u0940\u0902 \u0932\u0917 \u0938\u0915\u0924\u093E\u0964"
    },
    hideOutside: true
  },
  legalMeasure: {
    en: "Wet-bulb temperature in the work-room, 1.5 metres above the floor, against the dry bulb or a black globe if that is hotter.",
    hi: "\u0915\u093E\u092E \u0915\u0947 \u0915\u092E\u0930\u0947 \u092E\u0947\u0902 \u092B\u093C\u0930\u094D\u0936 \u0938\u0947 1.5 \u092E\u0940\u091F\u0930 \u090A\u092A\u0930 \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0924\u093E\u092A\u092E\u093E\u0928, \u0938\u0942\u0916\u0947 \u092C\u0932\u094D\u092C \u092F\u093E \u0909\u0938\u0938\u0947 \u0917\u0930\u094D\u092E \u0915\u093E\u0932\u0947 \u0917\u094D\u0932\u094B\u092C \u0915\u0947 \u092E\u0941\u0915\u093E\u092C\u0932\u0947\u0964"
  },
  clauses: [
    {
      id: "ga-24",
      article: "Goa Factories Rules 1985, rule 24(1), page 33",
      quote: {
        lang: "en",
        text: "In any factory the maximum wet-bulb temperature of air in a work-room at a height of 1.5 metres above the floor level shall not exceed 30 degrees centigrade and adequate air movement of at least 30 metres per minute shall be provided"
      },
      translation: {
        en: "In any factory the maximum wet-bulb temperature of air in a work-room at a height of 1.5 metres above the floor level shall not exceed 30 degrees centigrade and adequate air movement of at least 30 metres per minute shall be provided",
        hi: "\u0915\u093F\u0938\u0940 \u092D\u0940 \u0915\u093E\u0930\u0916\u093E\u0928\u0947 \u092E\u0947\u0902 \u0915\u093E\u092E \u0915\u0947 \u0915\u092E\u0930\u0947 \u092E\u0947\u0902 \u092B\u093C\u0930\u094D\u0936 \u0938\u0947 1.5 \u092E\u0940\u091F\u0930 \u090A\u092A\u0930 \u0939\u0935\u093E \u0915\u093E \u0905\u0927\u093F\u0915\u0924\u092E \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0924\u093E\u092A\u092E\u093E\u0928 30 \u0921\u093F\u0917\u094D\u0930\u0940 \u0938\u0947\u0902\u091F\u0940\u0917\u094D\u0930\u0947\u0921 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0928\u0939\u0940\u0902 \u0939\u094B\u0917\u093E \u0914\u0930 \u0915\u092E \u0938\u0947 \u0915\u092E 30 \u092E\u0940\u091F\u0930 \u092A\u094D\u0930\u0924\u093F \u092E\u093F\u0928\u091F \u0915\u0940 \u0939\u0935\u093E \u0915\u0940 \u0906\u0935\u093E\u091C\u093E\u0939\u0940 \u0930\u0916\u0940 \u091C\u093E\u090F\u0917\u0940\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://ifbgoa.goa.gov.in/sites/default/files/Goa%20Factories%20Rules%201985%20updated%20upto%2016th%20Amendment.pdf",
        sha256: "bcf515e6b908d32c4b2dc255e43e6bd9c3320470268ee85e054f5e8c53f46e8f",
        readOn: "2026-12-24",
        file: "in-ga/goa-factories-rules.pdf"
      },
      when: {
        all: [
          {
            setting: {
              where: [
                "indoor"
              ]
            }
          },
          {
            measure: "wet_bulb_c",
            op: "gt",
            value: 30,
            unit: "C",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "limit-exceeded",
        strength: "required",
        text: {
          en: "the room is over the 30 \xB0C wet-bulb limit",
          hi: "\u0915\u092E\u0930\u093E 30 \xB0C \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0915\u0940 \u0938\u0940\u092E\u093E \u0938\u0947 \u090A\u092A\u0930 \u0939\u0948"
        }
      },
      exceptions: []
    },
    {
      id: "ga-24-schedule",
      article: "Goa Factories Rules 1985, rule 24(1), Schedule, page 33",
      quote: {
        lang: "en",
        text: "in relation to dry-bulb temperature, the wet-bulb temperature in the workroom at the said height shall not exceed that shown in the Schedule annexed hereto, or as regards a dry-bulb readings, that specified in relation to the higher of these two dry-bulb readings"
      },
      translation: {
        en: "in relation to dry-bulb temperature, the wet-bulb temperature in the workroom at the said height shall not exceed that shown in the Schedule annexed hereto, or as regards a dry-bulb readings, that specified in relation to the higher of these two dry-bulb readings",
        hi: "\u0915\u093E\u092E \u0915\u0947 \u0915\u092E\u0930\u0947 \u092E\u0947\u0902 \u0909\u0938\u0940 \u090A\u0901\u091A\u093E\u0908 \u092A\u0930 \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0924\u093E\u092A\u092E\u093E\u0928, \u0938\u0942\u0916\u0947 \u0924\u093E\u092A\u092E\u093E\u0928 \u0915\u0947 \u0939\u093F\u0938\u093E\u092C \u0938\u0947, \u0938\u093E\u0925 \u0915\u0940 \u0905\u0928\u0941\u0938\u0942\u091A\u0940 \u092E\u0947\u0902 \u0926\u0940 \u0938\u0940\u092E\u093E \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0928\u0939\u0940\u0902 \u0939\u094B\u0917\u093E; \u092C\u0940\u091A \u0915\u0947 \u0938\u0942\u0916\u0947 \u0924\u093E\u092A\u092E\u093E\u0928 \u092A\u0930 \u0926\u094B\u0928\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u090A\u0901\u091A\u0947 \u0935\u093E\u0932\u0947 \u0924\u093E\u092A\u092E\u093E\u0928 \u0915\u0940 \u0938\u0940\u092E\u093E \u0932\u0917\u0947\u0917\u0940\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://ifbgoa.goa.gov.in/sites/default/files/Goa%20Factories%20Rules%201985%20updated%20upto%2016th%20Amendment.pdf",
        sha256: "bcf515e6b908d32c4b2dc255e43e6bd9c3320470268ee85e054f5e8c53f46e8f",
        readOn: "2026-12-24",
        file: "in-ga/goa-factories-rules.pdf"
      },
      when: {
        all: [
          {
            setting: {
              where: [
                "indoor"
              ]
            }
          },
          {
            schedule: [
              {
                from: 30,
                to: 34,
                maxWetBulb: 29
              },
              {
                from: 35,
                to: 39,
                maxWetBulb: 28.5
              },
              {
                from: 40,
                to: 44,
                maxWetBulb: 28
              },
              {
                from: 45,
                to: 47,
                maxWetBulb: 27.5
              }
            ],
            shadeAbove: 27
          }
        ]
      },
      duty: {
        kind: "limit-exceeded",
        strength: "required",
        text: {
          en: "the room is over the wet-bulb limit for its dry-bulb temperature",
          hi: "\u0915\u092E\u0930\u093E \u0905\u092A\u0928\u0947 \u0938\u0942\u0916\u0947 \u0924\u093E\u092A\u092E\u093E\u0928 \u0915\u0947 \u0932\u093F\u090F \u0924\u092F \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0938\u0940\u092E\u093E \u0938\u0947 \u090A\u092A\u0930 \u0939\u0948"
        }
      },
      exceptions: [
        {
          en: "Short exposure of up to an hour followed by enough rest in a cooler place, in processes that must be very hot.",
          hi: "\u092C\u0939\u0941\u0924 \u0917\u0930\u094D\u092E \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E\u0913\u0902 \u092E\u0947\u0902 \u090F\u0915 \u0918\u0902\u091F\u0947 \u0924\u0915 \u0915\u093E \u0915\u093E\u092E, \u091C\u093F\u0938\u0915\u0947 \u092C\u093E\u0926 \u0920\u0902\u0921\u0940 \u091C\u0917\u0939 \u092A\u0930 \u092A\u0930\u094D\u092F\u093E\u092A\u094D\u0924 \u0906\u0930\u093E\u092E \u0939\u094B\u0964"
        },
        {
          en: "Written exemption from the Chief Inspector.",
          hi: "\u092E\u0941\u0916\u094D\u092F \u0928\u093F\u0930\u0940\u0915\u094D\u0937\u0915 \u0915\u0940 \u0932\u093F\u0916\u093F\u0924 \u091B\u0942\u091F\u0964"
        }
      ],
      support: [
        {
          article: "Goa Factories Rules 1985, rule 24(1), first proviso, page 33",
          quote: {
            lang: "en",
            text: "exceeds the dry-bulb temperature of air, the temperature so recorded by the globe thermometer shall be taken in place of the dry-bulb temperature"
          },
          translation: {
            en: "exceeds the dry-bulb temperature of air, the temperature so recorded by the globe thermometer shall be taken in place of the dry-bulb temperature",
            hi: "(\u0917\u094D\u0932\u094B\u092C \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928) \u0939\u0935\u093E \u0915\u0947 \u0938\u0942\u0916\u0947 \u0924\u093E\u092A\u092E\u093E\u0928 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B \u0924\u094B \u0938\u0942\u0916\u0947 \u0924\u093E\u092A\u092E\u093E\u0928 \u0915\u0940 \u091C\u0917\u0939 \u0917\u094D\u0932\u094B\u092C \u0925\u0930\u094D\u092E\u093E\u092E\u0940\u091F\u0930 \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928 \u0932\u093F\u092F\u093E \u091C\u093E\u090F\u0917\u093E\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://ifbgoa.goa.gov.in/sites/default/files/Goa%20Factories%20Rules%201985%20updated%20upto%2016th%20Amendment.pdf",
            sha256: "bcf515e6b908d32c4b2dc255e43e6bd9c3320470268ee85e054f5e8c53f46e8f",
            readOn: "2026-12-24",
            file: "in-ga/goa-factories-rules.pdf"
          }
        },
        {
          article: "Goa Factories Rules 1985, rule 24(1), second proviso, page 34",
          quote: {
            lang: "en",
            text: "when the reading of the wet-bulb temperature outside in the shade exceeds 27 degrees centigrade, the value of the wet-bulb temperature allowed in the Schedule for a given dry-bulb temperature may be correspondingly exceed to the same extent"
          },
          translation: {
            en: "when the reading of the wet-bulb temperature outside in the shade exceeds 27 degrees centigrade, the value of the wet-bulb temperature allowed in the Schedule for a given dry-bulb temperature may be correspondingly exceed to the same extent",
            hi: "\u092C\u093E\u0939\u0930 \u091B\u093E\u092F\u093E \u092E\u0947\u0902 \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0924\u093E\u092A\u092E\u093E\u0928 27 \u0921\u093F\u0917\u094D\u0930\u0940 \u0938\u0947\u0902\u091F\u0940\u0917\u094D\u0930\u0947\u0921 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B \u0924\u094B \u0905\u0928\u0941\u0938\u0942\u091A\u0940 \u0915\u0940 \u0938\u0940\u092E\u093E \u092D\u0940 \u0909\u0924\u0928\u0940 \u0939\u0940 \u092C\u0922\u093C\u093E\u0908 \u091C\u093E \u0938\u0915\u0924\u0940 \u0939\u0948\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://ifbgoa.goa.gov.in/sites/default/files/Goa%20Factories%20Rules%201985%20updated%20upto%2016th%20Amendment.pdf",
            sha256: "bcf515e6b908d32c4b2dc255e43e6bd9c3320470268ee85e054f5e8c53f46e8f",
            readOn: "2026-12-24",
            file: "in-ga/goa-factories-rules.pdf"
          }
        }
      ]
    }
  ],
  notes: [
    "Between two bands the text takes the higher dry-bulb reading, so 34.5 \xB0C uses the 35 to 39 row.",
    "The proviso on a hot day outside raises the Schedule's value. It does not mention the flat 30 \xB0C, so the flat limit is read as staying. A lawyer may read it differently.",
    'Above 47 \xB0C dry bulb the Schedule gives no value: the answer there is "cannot say" unless the flat 30 \xB0C is crossed.',
    "A site meter usually gives a naturally ventilated wet bulb. The rule was written for a whirling hygrometer, which can read lower in still air."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/in-ga-factories.json",
    lawyerReviewed: false
  }
};

// data/rules/jp-2025.json
var jp_2025_default = {
  id: "jp-2025",
  law: "jp",
  country: "JP",
  name: {
    en: "Japan",
    hi: "\u091C\u093E\u092A\u093E\u0928"
  },
  instrument: "\u52B4\u50CD\u5B89\u5168\u885B\u751F\u898F\u5247 \u7B2C612\u6761\u306E2 (Ordinance on Industrial Safety and Health, Article 612-2), with circular \u57FA\u767A0520\u7B2C6\u53F7",
  authority: "Ministry of Health, Labour and Welfare",
  kind: "binding",
  inForce: {
    from: "2025-06-01",
    to: "2026-03-31"
  },
  scope: {
    en: "Work in a hot place, indoors or outdoors, expected to last 1 hour or more at a stretch or more than 4 hours in a day.",
    hi: "\u0917\u0930\u094D\u092E \u091C\u0917\u0939 \u092A\u0930, \u0905\u0902\u0926\u0930 \u092F\u093E \u092C\u093E\u0939\u0930, \u0935\u0939 \u0915\u093E\u092E \u091C\u094B \u0932\u0917\u093E\u0924\u093E\u0930 1 \u0918\u0902\u091F\u0947 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E, \u092F\u093E \u0926\u093F\u0928 \u092E\u0947\u0902 4 \u0918\u0902\u091F\u0947 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u091A\u0932\u0928\u0947 \u0935\u093E\u0932\u093E \u0939\u094B\u0964"
  },
  legalMeasure: {
    en: "WBGT or air temperature measured where the work is done. For airy outdoor work a weather forecast or the ministry's heat site may be used if it allows a judgement.",
    hi: "\u0915\u093E\u092E \u0915\u0940 \u091C\u0917\u0939 \u092A\u0930 \u0928\u093E\u092A\u093E WBGT \u092F\u093E \u0939\u0935\u093E \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928\u0964 \u0939\u0935\u093E\u0926\u093E\u0930 \u092C\u093E\u0939\u0930\u0940 \u0915\u093E\u092E \u092E\u0947\u0902 \u092E\u094C\u0938\u092E \u0915\u093E \u092A\u0942\u0930\u094D\u0935\u093E\u0928\u0941\u092E\u093E\u0928 \u092F\u093E \u092E\u0902\u0924\u094D\u0930\u093E\u0932\u092F \u0915\u0940 \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u092D\u0940 \u091A\u0932\u0947\u0917\u0940, \u0905\u0917\u0930 \u0909\u0938\u0938\u0947 \u092B\u093C\u0948\u0938\u0932\u093E \u0939\u094B \u0938\u0915\u0947\u0964"
  },
  clauses: [
    {
      id: "jp-612-2-2025",
      article: "\u52B4\u50CD\u5B89\u5168\u885B\u751F\u898F\u5247 \u7B2C\u516D\u767E\u5341\u4E8C\u6761\u306E\u4E8C \u7B2C1\u9805 (text in force 1 June 2025 to 31 March 2026)",
      quote: {
        lang: "ja",
        text: "\u4E8B\u696D\u8005\u306F\u3001\u6691\u71B1\u306A\u5834\u6240\u306B\u304A\u3044\u3066\u9023\u7D9A\u3057\u3066\u884C\u308F\u308C\u308B\u4F5C\u696D\u7B49\u71B1\u4E2D\u75C7\u3092\u751F\u305A\u308B\u304A\u305D\u308C\u306E\u3042\u308B\u4F5C\u696D\u3092\u884C\u3046\u3068\u304D\u306F\u3001\u3042\u3089\u304B\u3058\u3081\u3001\u5F53\u8A72\u4F5C\u696D\u306B\u5F93\u4E8B\u3059\u308B\u8005\u304C\u71B1\u4E2D\u75C7\u306E\u81EA\u899A\u75C7\u72B6\u3092\u6709\u3059\u308B\u5834\u5408\u53C8\u306F\u5F53\u8A72\u4F5C\u696D\u306B\u5F93\u4E8B\u3059\u308B\u8005\u306B\u71B1\u4E2D\u75C7\u304C\u751F\u3058\u305F\u7591\u3044\u304C\u3042\u308B\u3053\u3068\u3092\u5F53\u8A72\u4F5C\u696D\u306B\u5F93\u4E8B\u3059\u308B\u4ED6\u306E\u8005\u304C\u767A\u898B\u3057\u305F\u5834\u5408\u306B\u305D\u306E\u65E8\u306E\u5831\u544A\u3092\u3055\u305B\u308B\u4F53\u5236\u3092\u6574\u5099\u3057\u3001\u5F53\u8A72\u4F5C\u696D\u306B\u5F93\u4E8B\u3059\u308B\u8005\u306B\u5BFE\u3057\u3001\u5F53\u8A72\u4F53\u5236\u3092\u5468\u77E5\u3055\u305B\u306A\u3051\u308C\u3070\u306A\u3089\u306A\u3044\u3002"
      },
      translation: {
        en: "When carrying out work that may cause heat stroke, such as work done continuously in a hot place, the employer shall in advance set up a system for reporting when a person doing the work feels symptoms of heat stroke, or when another person finds someone suspected of having it, and shall make that system known to the people doing the work.",
        hi: "\u0917\u0930\u094D\u092E \u091C\u0917\u0939 \u092A\u0930 \u0932\u0917\u093E\u0924\u093E\u0930 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u093E\u092E \u091C\u0948\u0938\u0947, \u0932\u0942 \u0932\u0917\u0928\u0947 \u0915\u0940 \u0906\u0936\u0902\u0915\u093E \u0935\u093E\u0932\u0947 \u0915\u093E\u092E \u0938\u0947 \u092A\u0939\u0932\u0947 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0910\u0938\u0940 \u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E \u092C\u0928\u093E\u090F\u0917\u093E \u0915\u093F \u0915\u093E\u092E \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u094B \u0932\u0942 \u0915\u0947 \u0932\u0915\u094D\u0937\u0923 \u092E\u0939\u0938\u0942\u0938 \u0939\u094B\u0902, \u092F\u093E \u0915\u094B\u0908 \u0926\u0942\u0938\u0930\u093E \u0915\u093F\u0938\u0940 \u092E\u0947\u0902 \u0932\u0942 \u0915\u093E \u0936\u0915 \u0926\u0947\u0916\u0947, \u0924\u094B \u0909\u0938\u0915\u0940 \u0938\u0942\u091A\u0928\u093E \u0926\u0940 \u091C\u093E\u090F; \u0914\u0930 \u092F\u0939 \u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E \u0915\u093E\u092E \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u094B\u0902 \u0915\u094B \u092C\u0924\u093E\u0908 \u091C\u093E\u090F\u0917\u0940\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://laws.e-gov.go.jp/law/347M50002000032#Mp-Pa_3-Ch_5-At_612_2",
        sha256: "c4960e4991bf719a90b807d26224e159a06269c55850f76503a4fa7da9069cd6",
        readOn: "2026-12-24",
        file: "jp-egov/full-2025-06-01.xml"
      },
      when: {
        all: [
          {
            setting: {
              longWork: true
            }
          },
          {
            any: [
              {
                measure: "wbgt_c",
                op: "gte",
                value: 28,
                unit: "C",
                averaging: "instant"
              },
              {
                measure: "air_c",
                op: "gte",
                value: 31,
                unit: "C",
                averaging: "instant"
              }
            ]
          }
        ]
      },
      duty: {
        kind: "procedure",
        strength: "required",
        text: {
          en: "a system for reporting heat illness, ready and explained",
          hi: "\u0932\u0942 \u0915\u0940 \u0938\u0942\u091A\u0928\u093E \u0926\u0947\u0928\u0947 \u0915\u0940 \u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E, \u0924\u0948\u092F\u093E\u0930 \u0914\u0930 \u0938\u092C\u0915\u094B \u092C\u0924\u093E\u0908 \u0939\u0941\u0908"
        }
      },
      exceptions: [],
      support: [
        {
          article: "\u57FA\u767A0520\u7B2C6\u53F7, 20 May 2025, \u7B2C3-1(1)\u30A4",
          quote: {
            lang: "ja",
            text: "\u300C\u6691\u71B1\u306A\u5834\u6240\u300D\u3068\u306F\u3001\u6E7F\u7403\u9ED2\u7403\u6E29\u5EA6\uFF08WBGT\uFF09\u304C28\u5EA6\u4EE5\u4E0A\u53C8\u306F\u6C17\u6E29\u304C31\u5EA6\u4EE5\u4E0A\u306E\u5834\u6240\u3092\u3044\u3044"
          },
          translation: {
            en: 'A "hot place" means a place where the wet-bulb globe temperature (WBGT) is 28 degrees or more, or the air temperature is 31 degrees or more.',
            hi: '"\u0917\u0930\u094D\u092E \u091C\u0917\u0939" \u0915\u093E \u092E\u0924\u0932\u092C \u0935\u0939 \u091C\u0917\u0939 \u0939\u0948 \u091C\u0939\u093E\u0901 \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0917\u094D\u0932\u094B\u092C \u0924\u093E\u092A\u092E\u093E\u0928 (WBGT) 28 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B, \u092F\u093E \u0939\u0935\u093E \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928 31 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B\u0964',
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mhlw.go.jp/content/001490909.pdf",
            sha256: "73f5bd365128cf6a033293b6d2e64bbbd469bf38bed1a3e0e73a2a9d3d688615",
            readOn: "2026-12-24",
            file: "jp/kihatsu0520-6.pdf"
          }
        },
        {
          article: "\u57FA\u767A0520\u7B2C6\u53F7, 20 May 2025, \u7B2C3-1(1)\u30A4",
          quote: {
            lang: "ja",
            text: "\u7D99\u7D9A\u3057\u3066\uFF11\u6642\u9593\u4EE5\u4E0A\u53C8\u306F\uFF11\u65E5\u5F53\u305F\u308A\uFF14\u6642\u9593\u3092\u8D85\u3048\u3066\u884C\u308F\u308C\u308B\u3053\u3068\u304C\u898B\u8FBC\u307E\u308C\u308B\u4F5C\u696D\u3092\u3044\u3046\u3053\u3068\u3002"
          },
          translation: {
            en: "It means work expected to be done there for 1 hour or more at a stretch, or for more than 4 hours in a day.",
            hi: "\u0907\u0938\u0915\u093E \u092E\u0924\u0932\u092C \u0935\u0939 \u0915\u093E\u092E \u0939\u0948 \u091C\u094B \u0935\u0939\u093E\u0901 \u0932\u0917\u093E\u0924\u093E\u0930 1 \u0918\u0902\u091F\u0947 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E, \u092F\u093E \u0926\u093F\u0928 \u092E\u0947\u0902 4 \u0918\u0902\u091F\u0947 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u091A\u0932\u0928\u0947 \u0915\u093E \u0905\u0928\u0941\u092E\u093E\u0928 \u0939\u094B\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mhlw.go.jp/content/001490909.pdf",
            sha256: "73f5bd365128cf6a033293b6d2e64bbbd469bf38bed1a3e0e73a2a9d3d688615",
            readOn: "2026-12-24",
            file: "jp/kihatsu0520-6.pdf"
          }
        }
      ]
    },
    {
      id: "jp-612-2-2025-b",
      article: "\u52B4\u50CD\u5B89\u5168\u885B\u751F\u898F\u5247 \u7B2C\u516D\u767E\u5341\u4E8C\u6761\u306E\u4E8C \u7B2C2\u9805 (text in force 1 June 2025 to 31 March 2026)",
      quote: {
        lang: "ja",
        text: "\u4E8B\u696D\u8005\u306F\u3001\u6691\u71B1\u306A\u5834\u6240\u306B\u304A\u3044\u3066\u9023\u7D9A\u3057\u3066\u884C\u308F\u308C\u308B\u4F5C\u696D\u7B49\u71B1\u4E2D\u75C7\u3092\u751F\u305A\u308B\u304A\u305D\u308C\u306E\u3042\u308B\u4F5C\u696D\u3092\u884C\u3046\u3068\u304D\u306F\u3001\u3042\u3089\u304B\u3058\u3081\u3001\u4F5C\u696D\u5834\u3054\u3068\u306B\u3001\u5F53\u8A72\u4F5C\u696D\u304B\u3089\u306E\u96E2\u8131\u3001\u8EAB\u4F53\u306E\u51B7\u5374\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066\u533B\u5E2B\u306E\u8A3A\u5BDF\u53C8\u306F\u51E6\u7F6E\u3092\u53D7\u3051\u3055\u305B\u308B\u3053\u3068\u305D\u306E\u4ED6\u71B1\u4E2D\u75C7\u306E\u75C7\u72B6\u306E\u60AA\u5316\u3092\u9632\u6B62\u3059\u308B\u305F\u3081\u306B\u5FC5\u8981\u306A\u63AA\u7F6E\u306E\u5185\u5BB9\u53CA\u3073\u305D\u306E\u5B9F\u65BD\u306B\u95A2\u3059\u308B\u624B\u9806\u3092\u5B9A\u3081\u3001\u5F53\u8A72\u4F5C\u696D\u306B\u5F93\u4E8B\u3059\u308B\u8005\u306B\u5BFE\u3057\u3001\u5F53\u8A72\u63AA\u7F6E\u306E\u5185\u5BB9\u53CA\u3073\u305D\u306E\u5B9F\u65BD\u306B\u95A2\u3059\u308B\u624B\u9806\u3092\u5468\u77E5\u3055\u305B\u306A\u3051\u308C\u3070\u306A\u3089\u306A\u3044\u3002"
      },
      translation: {
        en: "When carrying out work that may cause heat stroke, such as work done continuously in a hot place, the employer shall in advance, for each workplace, set out the steps for leaving the work, cooling the body, being examined or treated by a doctor where needed, and other measures that keep heat stroke from getting worse, and shall make those steps known to the people doing the work.",
        hi: "\u0917\u0930\u094D\u092E \u091C\u0917\u0939 \u092A\u0930 \u0932\u0917\u093E\u0924\u093E\u0930 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u093E\u092E \u091C\u0948\u0938\u0947, \u0932\u0942 \u0932\u0917\u0928\u0947 \u0915\u0940 \u0906\u0936\u0902\u0915\u093E \u0935\u093E\u0932\u0947 \u0915\u093E\u092E \u0938\u0947 \u092A\u0939\u0932\u0947 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0939\u0930 \u0915\u093E\u0930\u094D\u092F\u0938\u094D\u0925\u0932 \u0915\u0947 \u0932\u093F\u090F \u092F\u0947 \u0915\u0926\u092E \u0924\u092F \u0915\u0930\u0947\u0917\u093E: \u0915\u093E\u092E \u0938\u0947 \u0939\u091F\u0928\u093E, \u0936\u0930\u0940\u0930 \u0915\u094B \u0920\u0902\u0921\u093E \u0915\u0930\u0928\u093E, \u091C\u093C\u0930\u0942\u0930\u0924 \u0939\u094B \u0924\u094B \u0921\u0949\u0915\u094D\u091F\u0930 \u0938\u0947 \u091C\u093E\u0901\u091A \u092F\u093E \u0907\u0932\u093E\u091C, \u0914\u0930 \u0939\u093E\u0932\u0924 \u092C\u093F\u0917\u0921\u093C\u0928\u0947 \u0938\u0947 \u0930\u094B\u0915\u0928\u0947 \u0915\u0947 \u0926\u0942\u0938\u0930\u0947 \u0909\u092A\u093E\u092F; \u0914\u0930 \u092F\u0947 \u0915\u0926\u092E \u0915\u093E\u092E \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u094B\u0902 \u0915\u094B \u092C\u0924\u093E\u090F\u0917\u093E\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://laws.e-gov.go.jp/law/347M50002000032#Mp-Pa_3-Ch_5-At_612_2",
        sha256: "c4960e4991bf719a90b807d26224e159a06269c55850f76503a4fa7da9069cd6",
        readOn: "2026-12-24",
        file: "jp-egov/full-2025-06-01.xml"
      },
      when: {
        all: [
          {
            setting: {
              longWork: true
            }
          },
          {
            any: [
              {
                measure: "wbgt_c",
                op: "gte",
                value: 28,
                unit: "C",
                averaging: "instant"
              },
              {
                measure: "air_c",
                op: "gte",
                value: 31,
                unit: "C",
                averaging: "instant"
              }
            ]
          }
        ]
      },
      duty: {
        kind: "procedure",
        strength: "required",
        text: {
          en: "written steps for leaving work, cooling and medical care, ready and explained",
          hi: "\u0915\u093E\u092E \u0938\u0947 \u0939\u091F\u0928\u0947, \u0920\u0902\u0921\u0915 \u0914\u0930 \u0907\u0932\u093E\u091C \u0915\u0947 \u0932\u093F\u0916\u093F\u0924 \u0915\u0926\u092E, \u0924\u0948\u092F\u093E\u0930 \u0914\u0930 \u0938\u092C\u0915\u094B \u092C\u0924\u093E\u090F \u0939\u0941\u090F"
        }
      },
      exceptions: [],
      support: [
        {
          article: "\u57FA\u767A0520\u7B2C6\u53F7, 20 May 2025, \u7B2C3-1(1)\u30A4",
          quote: {
            lang: "ja",
            text: "\u300C\u6691\u71B1\u306A\u5834\u6240\u300D\u3068\u306F\u3001\u6E7F\u7403\u9ED2\u7403\u6E29\u5EA6\uFF08WBGT\uFF09\u304C28\u5EA6\u4EE5\u4E0A\u53C8\u306F\u6C17\u6E29\u304C31\u5EA6\u4EE5\u4E0A\u306E\u5834\u6240\u3092\u3044\u3044"
          },
          translation: {
            en: 'A "hot place" means a place where the wet-bulb globe temperature (WBGT) is 28 degrees or more, or the air temperature is 31 degrees or more.',
            hi: '"\u0917\u0930\u094D\u092E \u091C\u0917\u0939" \u0915\u093E \u092E\u0924\u0932\u092C \u0935\u0939 \u091C\u0917\u0939 \u0939\u0948 \u091C\u0939\u093E\u0901 \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0917\u094D\u0932\u094B\u092C \u0924\u093E\u092A\u092E\u093E\u0928 (WBGT) 28 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B, \u092F\u093E \u0939\u0935\u093E \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928 31 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B\u0964',
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mhlw.go.jp/content/001490909.pdf",
            sha256: "73f5bd365128cf6a033293b6d2e64bbbd469bf38bed1a3e0e73a2a9d3d688615",
            readOn: "2026-12-24",
            file: "jp/kihatsu0520-6.pdf"
          }
        },
        {
          article: "\u57FA\u767A0520\u7B2C6\u53F7, 20 May 2025, \u7B2C3-1(1)\u30A4",
          quote: {
            lang: "ja",
            text: "\u7D99\u7D9A\u3057\u3066\uFF11\u6642\u9593\u4EE5\u4E0A\u53C8\u306F\uFF11\u65E5\u5F53\u305F\u308A\uFF14\u6642\u9593\u3092\u8D85\u3048\u3066\u884C\u308F\u308C\u308B\u3053\u3068\u304C\u898B\u8FBC\u307E\u308C\u308B\u4F5C\u696D\u3092\u3044\u3046\u3053\u3068\u3002"
          },
          translation: {
            en: "It means work expected to be done there for 1 hour or more at a stretch, or for more than 4 hours in a day.",
            hi: "\u0907\u0938\u0915\u093E \u092E\u0924\u0932\u092C \u0935\u0939 \u0915\u093E\u092E \u0939\u0948 \u091C\u094B \u0935\u0939\u093E\u0901 \u0932\u0917\u093E\u0924\u093E\u0930 1 \u0918\u0902\u091F\u0947 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E, \u092F\u093E \u0926\u093F\u0928 \u092E\u0947\u0902 4 \u0918\u0902\u091F\u0947 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u091A\u0932\u0928\u0947 \u0915\u093E \u0905\u0928\u0941\u092E\u093E\u0928 \u0939\u094B\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mhlw.go.jp/content/001490909.pdf",
            sha256: "73f5bd365128cf6a033293b6d2e64bbbd469bf38bed1a3e0e73a2a9d3d688615",
            readOn: "2026-12-24",
            file: "jp/kihatsu0520-6.pdf"
          }
        }
      ]
    }
  ],
  notes: [
    "The article itself has no number. The 28 \xB0C and 31 \xB0C come from circular \u57FA\u767A0520\u7B2C6\u53F7 of 20 May 2025, which explains 'hot place'.",
    "It asks for preparation. It sets no rest time and does not stop work."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/jp-2025.json",
    lawyerReviewed: false
  }
};

// data/rules/jp-2026.json
var jp_2026_default = {
  id: "jp-2026",
  law: "jp",
  country: "JP",
  name: {
    en: "Japan",
    hi: "\u091C\u093E\u092A\u093E\u0928"
  },
  instrument: "\u52B4\u50CD\u5B89\u5168\u885B\u751F\u898F\u5247 \u7B2C612\u6761\u306E2 (Ordinance on Industrial Safety and Health, Article 612-2), with circular \u57FA\u767A0520\u7B2C6\u53F7",
  authority: "Ministry of Health, Labour and Welfare",
  kind: "binding",
  inForce: {
    from: "2026-04-01",
    to: null
  },
  scope: {
    en: "Work in a hot place, indoors or outdoors, expected to last 1 hour or more at a stretch or more than 4 hours in a day.",
    hi: "\u0917\u0930\u094D\u092E \u091C\u0917\u0939 \u092A\u0930, \u0905\u0902\u0926\u0930 \u092F\u093E \u092C\u093E\u0939\u0930, \u0935\u0939 \u0915\u093E\u092E \u091C\u094B \u0932\u0917\u093E\u0924\u093E\u0930 1 \u0918\u0902\u091F\u0947 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E, \u092F\u093E \u0926\u093F\u0928 \u092E\u0947\u0902 4 \u0918\u0902\u091F\u0947 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u091A\u0932\u0928\u0947 \u0935\u093E\u0932\u093E \u0939\u094B\u0964"
  },
  legalMeasure: {
    en: "WBGT or air temperature measured where the work is done. For airy outdoor work a weather forecast or the ministry's heat site may be used if it allows a judgement.",
    hi: "\u0915\u093E\u092E \u0915\u0940 \u091C\u0917\u0939 \u092A\u0930 \u0928\u093E\u092A\u093E WBGT \u092F\u093E \u0939\u0935\u093E \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928\u0964 \u0939\u0935\u093E\u0926\u093E\u0930 \u092C\u093E\u0939\u0930\u0940 \u0915\u093E\u092E \u092E\u0947\u0902 \u092E\u094C\u0938\u092E \u0915\u093E \u092A\u0942\u0930\u094D\u0935\u093E\u0928\u0941\u092E\u093E\u0928 \u092F\u093E \u092E\u0902\u0924\u094D\u0930\u093E\u0932\u092F \u0915\u0940 \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u092D\u0940 \u091A\u0932\u0947\u0917\u0940, \u0905\u0917\u0930 \u0909\u0938\u0938\u0947 \u092B\u093C\u0948\u0938\u0932\u093E \u0939\u094B \u0938\u0915\u0947\u0964"
  },
  clauses: [
    {
      id: "jp-612-2-2026",
      article: "\u52B4\u50CD\u5B89\u5168\u885B\u751F\u898F\u5247 \u7B2C\u516D\u767E\u5341\u4E8C\u6761\u306E\u4E8C \u7B2C1\u9805 (text in force from 1 April 2026)",
      quote: {
        lang: "ja",
        text: "\u4E8B\u696D\u8005\u306F\u3001\u6691\u71B1\u306A\u5834\u6240\u306B\u304A\u3044\u3066\u9023\u7D9A\u3057\u3066\u884C\u308F\u308C\u308B\u4F5C\u696D\u7B49\u71B1\u4E2D\u75C7\u3092\u751F\u305A\u308B\u304A\u305D\u308C\u306E\u3042\u308B\u4F5C\u696D\u3092\u884C\u3046\u3068\u304D\u306F\u3001\u3042\u3089\u304B\u3058\u3081\u3001\u5F53\u8A72\u4F5C\u696D\u306B\u5F93\u4E8B\u3059\u308B\u4F5C\u696D\u5F93\u4E8B\u8005\u304C\u71B1\u4E2D\u75C7\u306E\u81EA\u899A\u75C7\u72B6\u3092\u6709\u3059\u308B\u5834\u5408\u53C8\u306F\u5F53\u8A72\u4F5C\u696D\u306B\u5F93\u4E8B\u3059\u308B\u4F5C\u696D\u5F93\u4E8B\u8005\u306B\u71B1\u4E2D\u75C7\u304C\u751F\u3058\u305F\u7591\u3044\u304C\u3042\u308B\u3053\u3068\u3092\u5F53\u8A72\u4F5C\u696D\u306B\u5F93\u4E8B\u3059\u308B\u4ED6\u306E\u4F5C\u696D\u5F93\u4E8B\u8005\u304C\u767A\u898B\u3057\u305F\u5834\u5408\u306B\u305D\u306E\u65E8\u306E\u5831\u544A\u3092\u3055\u305B\u308B\u4F53\u5236\u3092\u6574\u5099\u3057\u3001\u5F53\u8A72\u4F5C\u696D\u306B\u5F93\u4E8B\u3059\u308B\u4F5C\u696D\u5F93\u4E8B\u8005\u306B\u5BFE\u3057\u3001\u5F53\u8A72\u4F53\u5236\u3092\u5468\u77E5\u3055\u305B\u306A\u3051\u308C\u3070\u306A\u3089\u306A\u3044\u3002"
      },
      translation: {
        en: "When carrying out work that may cause heat stroke, such as work done continuously in a hot place, the employer shall in advance set up a system for reporting when a worker on the job feels symptoms of heat stroke, or when another worker finds someone suspected of having it, and shall make that system known to the workers on the job.",
        hi: "\u0917\u0930\u094D\u092E \u091C\u0917\u0939 \u092A\u0930 \u0932\u0917\u093E\u0924\u093E\u0930 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u093E\u092E \u091C\u0948\u0938\u0947, \u0932\u0942 \u0932\u0917\u0928\u0947 \u0915\u0940 \u0906\u0936\u0902\u0915\u093E \u0935\u093E\u0932\u0947 \u0915\u093E\u092E \u0938\u0947 \u092A\u0939\u0932\u0947 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0910\u0938\u0940 \u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E \u092C\u0928\u093E\u090F\u0917\u093E \u0915\u093F \u0915\u093E\u092E \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u0930\u094D\u092E\u0940 \u0915\u094B \u0932\u0942 \u0915\u0947 \u0932\u0915\u094D\u0937\u0923 \u092E\u0939\u0938\u0942\u0938 \u0939\u094B\u0902, \u092F\u093E \u0915\u094B\u0908 \u0926\u0942\u0938\u0930\u093E \u0915\u0930\u094D\u092E\u0940 \u0915\u093F\u0938\u0940 \u092E\u0947\u0902 \u0932\u0942 \u0915\u093E \u0936\u0915 \u0926\u0947\u0916\u0947, \u0924\u094B \u0909\u0938\u0915\u0940 \u0938\u0942\u091A\u0928\u093E \u0926\u0940 \u091C\u093E\u090F; \u0914\u0930 \u092F\u0939 \u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E \u0909\u0928 \u0915\u0930\u094D\u092E\u093F\u092F\u094B\u0902 \u0915\u094B \u092C\u0924\u093E\u0908 \u091C\u093E\u090F\u0917\u0940\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://laws.e-gov.go.jp/law/347M50002000032#Mp-Pa_3-Ch_5-At_612_2",
        sha256: "07c50e4080f0aecd9fd02bc763838a57874aa1a37b5c4230417a5e32d94f1066",
        readOn: "2026-12-24",
        file: "jp-egov/full-2026-12-24.xml"
      },
      when: {
        all: [
          {
            setting: {
              longWork: true
            }
          },
          {
            any: [
              {
                measure: "wbgt_c",
                op: "gte",
                value: 28,
                unit: "C",
                averaging: "instant"
              },
              {
                measure: "air_c",
                op: "gte",
                value: 31,
                unit: "C",
                averaging: "instant"
              }
            ]
          }
        ]
      },
      duty: {
        kind: "procedure",
        strength: "required",
        text: {
          en: "a system for reporting heat illness, ready and explained",
          hi: "\u0932\u0942 \u0915\u0940 \u0938\u0942\u091A\u0928\u093E \u0926\u0947\u0928\u0947 \u0915\u0940 \u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E, \u0924\u0948\u092F\u093E\u0930 \u0914\u0930 \u0938\u092C\u0915\u094B \u092C\u0924\u093E\u0908 \u0939\u0941\u0908"
        }
      },
      exceptions: [],
      support: [
        {
          article: "\u57FA\u767A0520\u7B2C6\u53F7, 20 May 2025, \u7B2C3-1(1)\u30A4",
          quote: {
            lang: "ja",
            text: "\u300C\u6691\u71B1\u306A\u5834\u6240\u300D\u3068\u306F\u3001\u6E7F\u7403\u9ED2\u7403\u6E29\u5EA6\uFF08WBGT\uFF09\u304C28\u5EA6\u4EE5\u4E0A\u53C8\u306F\u6C17\u6E29\u304C31\u5EA6\u4EE5\u4E0A\u306E\u5834\u6240\u3092\u3044\u3044"
          },
          translation: {
            en: 'A "hot place" means a place where the wet-bulb globe temperature (WBGT) is 28 degrees or more, or the air temperature is 31 degrees or more.',
            hi: '"\u0917\u0930\u094D\u092E \u091C\u0917\u0939" \u0915\u093E \u092E\u0924\u0932\u092C \u0935\u0939 \u091C\u0917\u0939 \u0939\u0948 \u091C\u0939\u093E\u0901 \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0917\u094D\u0932\u094B\u092C \u0924\u093E\u092A\u092E\u093E\u0928 (WBGT) 28 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B, \u092F\u093E \u0939\u0935\u093E \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928 31 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B\u0964',
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mhlw.go.jp/content/001490909.pdf",
            sha256: "73f5bd365128cf6a033293b6d2e64bbbd469bf38bed1a3e0e73a2a9d3d688615",
            readOn: "2026-12-24",
            file: "jp/kihatsu0520-6.pdf"
          }
        },
        {
          article: "\u57FA\u767A0520\u7B2C6\u53F7, 20 May 2025, \u7B2C3-1(1)\u30A4",
          quote: {
            lang: "ja",
            text: "\u7D99\u7D9A\u3057\u3066\uFF11\u6642\u9593\u4EE5\u4E0A\u53C8\u306F\uFF11\u65E5\u5F53\u305F\u308A\uFF14\u6642\u9593\u3092\u8D85\u3048\u3066\u884C\u308F\u308C\u308B\u3053\u3068\u304C\u898B\u8FBC\u307E\u308C\u308B\u4F5C\u696D\u3092\u3044\u3046\u3053\u3068\u3002"
          },
          translation: {
            en: "It means work expected to be done there for 1 hour or more at a stretch, or for more than 4 hours in a day.",
            hi: "\u0907\u0938\u0915\u093E \u092E\u0924\u0932\u092C \u0935\u0939 \u0915\u093E\u092E \u0939\u0948 \u091C\u094B \u0935\u0939\u093E\u0901 \u0932\u0917\u093E\u0924\u093E\u0930 1 \u0918\u0902\u091F\u0947 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E, \u092F\u093E \u0926\u093F\u0928 \u092E\u0947\u0902 4 \u0918\u0902\u091F\u0947 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u091A\u0932\u0928\u0947 \u0915\u093E \u0905\u0928\u0941\u092E\u093E\u0928 \u0939\u094B\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mhlw.go.jp/content/001490909.pdf",
            sha256: "73f5bd365128cf6a033293b6d2e64bbbd469bf38bed1a3e0e73a2a9d3d688615",
            readOn: "2026-12-24",
            file: "jp/kihatsu0520-6.pdf"
          }
        }
      ]
    },
    {
      id: "jp-612-2-2026-b",
      article: "\u52B4\u50CD\u5B89\u5168\u885B\u751F\u898F\u5247 \u7B2C\u516D\u767E\u5341\u4E8C\u6761\u306E\u4E8C \u7B2C2\u9805 (text in force from 1 April 2026)",
      quote: {
        lang: "ja",
        text: "\u4E8B\u696D\u8005\u306F\u3001\u6691\u71B1\u306A\u5834\u6240\u306B\u304A\u3044\u3066\u9023\u7D9A\u3057\u3066\u884C\u308F\u308C\u308B\u4F5C\u696D\u7B49\u71B1\u4E2D\u75C7\u3092\u751F\u305A\u308B\u304A\u305D\u308C\u306E\u3042\u308B\u4F5C\u696D\u3092\u884C\u3046\u3068\u304D\u306F\u3001\u3042\u3089\u304B\u3058\u3081\u3001\u4F5C\u696D\u5834\u3054\u3068\u306B\u3001\u5F53\u8A72\u4F5C\u696D\u304B\u3089\u306E\u96E2\u8131\u3001\u8EAB\u4F53\u306E\u51B7\u5374\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066\u533B\u5E2B\u306E\u8A3A\u5BDF\u53C8\u306F\u51E6\u7F6E\u3092\u53D7\u3051\u3055\u305B\u308B\u3053\u3068\u305D\u306E\u4ED6\u71B1\u4E2D\u75C7\u306E\u75C7\u72B6\u306E\u60AA\u5316\u3092\u9632\u6B62\u3059\u308B\u305F\u3081\u306B\u5FC5\u8981\u306A\u63AA\u7F6E\u306E\u5185\u5BB9\u53CA\u3073\u305D\u306E\u5B9F\u65BD\u306B\u95A2\u3059\u308B\u624B\u9806\u3092\u5B9A\u3081\u3001\u5F53\u8A72\u4F5C\u696D\u306B\u5F93\u4E8B\u3059\u308B\u4F5C\u696D\u5F93\u4E8B\u8005\u306B\u5BFE\u3057\u3001\u5F53\u8A72\u63AA\u7F6E\u306E\u5185\u5BB9\u53CA\u3073\u305D\u306E\u5B9F\u65BD\u306B\u95A2\u3059\u308B\u624B\u9806\u3092\u5468\u77E5\u3055\u305B\u306A\u3051\u308C\u3070\u306A\u3089\u306A\u3044\u3002"
      },
      translation: {
        en: "When carrying out work that may cause heat stroke, such as work done continuously in a hot place, the employer shall in advance, for each workplace, set out the steps for leaving the work, cooling the body, being examined or treated by a doctor where needed, and other measures that keep heat stroke from getting worse, and shall make those steps known to the workers on the job.",
        hi: "\u0917\u0930\u094D\u092E \u091C\u0917\u0939 \u092A\u0930 \u0932\u0917\u093E\u0924\u093E\u0930 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u093E\u092E \u091C\u0948\u0938\u0947, \u0932\u0942 \u0932\u0917\u0928\u0947 \u0915\u0940 \u0906\u0936\u0902\u0915\u093E \u0935\u093E\u0932\u0947 \u0915\u093E\u092E \u0938\u0947 \u092A\u0939\u0932\u0947 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0939\u0930 \u0915\u093E\u0930\u094D\u092F\u0938\u094D\u0925\u0932 \u0915\u0947 \u0932\u093F\u090F \u092F\u0947 \u0915\u0926\u092E \u0924\u092F \u0915\u0930\u0947\u0917\u093E: \u0915\u093E\u092E \u0938\u0947 \u0939\u091F\u0928\u093E, \u0936\u0930\u0940\u0930 \u0915\u094B \u0920\u0902\u0921\u093E \u0915\u0930\u0928\u093E, \u091C\u093C\u0930\u0942\u0930\u0924 \u0939\u094B \u0924\u094B \u0921\u0949\u0915\u094D\u091F\u0930 \u0938\u0947 \u091C\u093E\u0901\u091A \u092F\u093E \u0907\u0932\u093E\u091C, \u0914\u0930 \u0939\u093E\u0932\u0924 \u092C\u093F\u0917\u0921\u093C\u0928\u0947 \u0938\u0947 \u0930\u094B\u0915\u0928\u0947 \u0915\u0947 \u0926\u0942\u0938\u0930\u0947 \u0909\u092A\u093E\u092F; \u0914\u0930 \u092F\u0947 \u0915\u0926\u092E \u0915\u093E\u092E \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u0930\u094D\u092E\u093F\u092F\u094B\u0902 \u0915\u094B \u092C\u0924\u093E\u090F\u0917\u093E\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://laws.e-gov.go.jp/law/347M50002000032#Mp-Pa_3-Ch_5-At_612_2",
        sha256: "07c50e4080f0aecd9fd02bc763838a57874aa1a37b5c4230417a5e32d94f1066",
        readOn: "2026-12-24",
        file: "jp-egov/full-2026-12-24.xml"
      },
      when: {
        all: [
          {
            setting: {
              longWork: true
            }
          },
          {
            any: [
              {
                measure: "wbgt_c",
                op: "gte",
                value: 28,
                unit: "C",
                averaging: "instant"
              },
              {
                measure: "air_c",
                op: "gte",
                value: 31,
                unit: "C",
                averaging: "instant"
              }
            ]
          }
        ]
      },
      duty: {
        kind: "procedure",
        strength: "required",
        text: {
          en: "written steps for leaving work, cooling and medical care, ready and explained",
          hi: "\u0915\u093E\u092E \u0938\u0947 \u0939\u091F\u0928\u0947, \u0920\u0902\u0921\u0915 \u0914\u0930 \u0907\u0932\u093E\u091C \u0915\u0947 \u0932\u093F\u0916\u093F\u0924 \u0915\u0926\u092E, \u0924\u0948\u092F\u093E\u0930 \u0914\u0930 \u0938\u092C\u0915\u094B \u092C\u0924\u093E\u090F \u0939\u0941\u090F"
        }
      },
      exceptions: [],
      support: [
        {
          article: "\u57FA\u767A0520\u7B2C6\u53F7, 20 May 2025, \u7B2C3-1(1)\u30A4",
          quote: {
            lang: "ja",
            text: "\u300C\u6691\u71B1\u306A\u5834\u6240\u300D\u3068\u306F\u3001\u6E7F\u7403\u9ED2\u7403\u6E29\u5EA6\uFF08WBGT\uFF09\u304C28\u5EA6\u4EE5\u4E0A\u53C8\u306F\u6C17\u6E29\u304C31\u5EA6\u4EE5\u4E0A\u306E\u5834\u6240\u3092\u3044\u3044"
          },
          translation: {
            en: 'A "hot place" means a place where the wet-bulb globe temperature (WBGT) is 28 degrees or more, or the air temperature is 31 degrees or more.',
            hi: '"\u0917\u0930\u094D\u092E \u091C\u0917\u0939" \u0915\u093E \u092E\u0924\u0932\u092C \u0935\u0939 \u091C\u0917\u0939 \u0939\u0948 \u091C\u0939\u093E\u0901 \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0917\u094D\u0932\u094B\u092C \u0924\u093E\u092A\u092E\u093E\u0928 (WBGT) 28 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B, \u092F\u093E \u0939\u0935\u093E \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928 31 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B\u0964',
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mhlw.go.jp/content/001490909.pdf",
            sha256: "73f5bd365128cf6a033293b6d2e64bbbd469bf38bed1a3e0e73a2a9d3d688615",
            readOn: "2026-12-24",
            file: "jp/kihatsu0520-6.pdf"
          }
        },
        {
          article: "\u57FA\u767A0520\u7B2C6\u53F7, 20 May 2025, \u7B2C3-1(1)\u30A4",
          quote: {
            lang: "ja",
            text: "\u7D99\u7D9A\u3057\u3066\uFF11\u6642\u9593\u4EE5\u4E0A\u53C8\u306F\uFF11\u65E5\u5F53\u305F\u308A\uFF14\u6642\u9593\u3092\u8D85\u3048\u3066\u884C\u308F\u308C\u308B\u3053\u3068\u304C\u898B\u8FBC\u307E\u308C\u308B\u4F5C\u696D\u3092\u3044\u3046\u3053\u3068\u3002"
          },
          translation: {
            en: "It means work expected to be done there for 1 hour or more at a stretch, or for more than 4 hours in a day.",
            hi: "\u0907\u0938\u0915\u093E \u092E\u0924\u0932\u092C \u0935\u0939 \u0915\u093E\u092E \u0939\u0948 \u091C\u094B \u0935\u0939\u093E\u0901 \u0932\u0917\u093E\u0924\u093E\u0930 1 \u0918\u0902\u091F\u0947 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E, \u092F\u093E \u0926\u093F\u0928 \u092E\u0947\u0902 4 \u0918\u0902\u091F\u0947 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u091A\u0932\u0928\u0947 \u0915\u093E \u0905\u0928\u0941\u092E\u093E\u0928 \u0939\u094B\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mhlw.go.jp/content/001490909.pdf",
            sha256: "73f5bd365128cf6a033293b6d2e64bbbd469bf38bed1a3e0e73a2a9d3d688615",
            readOn: "2026-12-24",
            file: "jp/kihatsu0520-6.pdf"
          }
        }
      ]
    }
  ],
  notes: [
    "The article itself has no number. The 28 \xB0C and 31 \xB0C come from circular \u57FA\u767A0520\u7B2C6\u53F7 of 20 May 2025, which explains 'hot place'.",
    "It asks for preparation. It sets no rest time and does not stop work.",
    "From 1 April 2026 the wording changed from people doing the work to \u4F5C\u696D\u5F93\u4E8B\u8005, a wider group. The numbers did not change."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/jp-2026.json",
    lawyerReviewed: false
  }
};

// data/rules/kr-2025.json
var kr_2025_default = {
  id: "kr-2025",
  law: "kr",
  country: "KR",
  name: {
    en: "South Korea",
    hi: "\u0926\u0915\u094D\u0937\u093F\u0923 \u0915\u094B\u0930\u093F\u092F\u093E"
  },
  instrument: "\uC0B0\uC5C5\uC548\uC804\uBCF4\uAC74\uAE30\uC900\uC5D0 \uAD00\uD55C \uADDC\uCE59 (Rules on Occupational Safety and Health Standards), Articles 559, 560 and 562",
  authority: "Ministry of Employment and Labor",
  kind: "binding",
  inForce: {
    from: "2025-07-17",
    to: null
  },
  scope: {
    en: "Prolonged work at a workplace, indoors or outdoors, where the apparent temperature reaches 31 \xB0C. The rule does not say how long 'prolonged' is.",
    hi: "\u0905\u0902\u0926\u0930 \u092F\u093E \u092C\u093E\u0939\u0930 \u0915\u093E \u0935\u0939 \u0932\u0902\u092C\u093E \u0915\u093E\u092E \u091C\u0939\u093E\u0901 \u092E\u0939\u0938\u0942\u0938 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u093E \u0924\u093E\u092A\u092E\u093E\u0928 31 \xB0C \u0924\u0915 \u092A\u0939\u0941\u0901\u091A\u0947\u0964 \u0928\u093F\u092F\u092E \u092F\u0939 \u0928\u0939\u0940\u0902 \u092C\u0924\u093E\u0924\u093E \u0915\u093F '\u0932\u0902\u092C\u093E' \u0915\u093F\u0924\u0928\u093E \u0939\u0948\u0964"
  },
  legalMeasure: {
    en: "Apparent temperature measured 1.2 to 1.5 metres above the floor. For outdoor work that moves about, the weather agency's published figure may be used (Annex 13-2).",
    hi: "\u092B\u093C\u0930\u094D\u0936 \u0938\u0947 1.2 \u0938\u0947 1.5 \u092E\u0940\u091F\u0930 \u090A\u092A\u0930 \u092E\u0939\u0938\u0942\u0938 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u093E \u0924\u093E\u092A\u092E\u093E\u0928\u0964 \u091C\u0917\u0939 \u092C\u0926\u0932\u0924\u0947 \u092C\u093E\u0939\u0930\u0940 \u0915\u093E\u092E \u092E\u0947\u0902 \u092E\u094C\u0938\u092E \u090F\u091C\u0947\u0902\u0938\u0940 \u0915\u093E \u092A\u094D\u0930\u0915\u093E\u0936\u093F\u0924 \u0906\u0901\u0915\u0921\u093C\u093E \u092D\u0940 \u091A\u0932\u0947\u0917\u093E (\u092A\u0930\u093F\u0936\u093F\u0937\u094D\u091F 13-2)\u0964"
  },
  clauses: [
    {
      id: "kr-560-3",
      article: "\uC0B0\uC5C5\uC548\uC804\uBCF4\uAC74\uAE30\uC900\uC5D0 \uAD00\uD55C \uADDC\uCE59, Article 560(3)",
      quote: {
        lang: "ko",
        text: "\uCCB4\uAC10\uC628\uB3C4 33\uB3C4 \uC774\uC0C1\uC778 \uC791\uC5C5\uC7A5\uC18C\uC5D0\uC11C \uD3ED\uC5FC\uC791\uC5C5\uC744 \uD558\uB294 \uACBD\uC6B0\uC5D0\uB294 \uB9E4 2\uC2DC\uAC04 \uC774\uB0B4\uC5D0 20\uBD84 \uC774\uC0C1\uC758 \uD734\uC2DD\uC744 \uC8FC\uC5B4\uC57C \uD55C\uB2E4."
      },
      translation: {
        en: "Where workers do heat-wave work at a workplace whose apparent temperature is 33 degrees or more, a rest of at least 20 minutes shall be given within every 2 hours.",
        hi: "\u091C\u093F\u0938 \u0915\u093E\u0930\u094D\u092F\u0938\u094D\u0925\u0932 \u092A\u0930 \u092E\u0939\u0938\u0942\u0938 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u093E \u0924\u093E\u092A\u092E\u093E\u0928 33 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B \u0914\u0930 \u0935\u0939\u093E\u0901 \u0932\u0942 \u092E\u0947\u0902 \u0915\u093E\u092E \u0939\u094B \u0930\u0939\u093E \u0939\u094B, \u0935\u0939\u093E\u0901 \u0939\u0930 2 \u0918\u0902\u091F\u0947 \u0915\u0947 \u092D\u0940\u0924\u0930 \u0915\u092E \u0938\u0947 \u0915\u092E 20 \u092E\u093F\u0928\u091F \u0915\u093E \u0906\u0930\u093E\u092E \u0926\u0947\u0928\u093E \u0939\u094B\u0917\u093E\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.law.go.kr/\uBC95\uB839/\uC0B0\uC5C5\uC548\uC804\uBCF4\uAC74\uAE30\uC900\uC5D0\uAD00\uD55C\uADDC\uCE59/\uC81C560\uC870",
        sha256: "2f834cb31fc12e16265167f822001362fbc6efce913844197058daefff0994fd",
        readOn: "2026-12-24",
        file: "kr/full.html"
      },
      when: {
        all: [
          {
            setting: {
              longWork: true
            }
          },
          {
            measure: "kma_apparent_c",
            op: "gte",
            value: 33,
            unit: "C",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 20,
        everyMinutes: 120,
        text: {
          en: "20 minutes' rest within every 2 hours",
          hi: "\u0939\u0930 2 \u0918\u0902\u091F\u0947 \u0915\u0947 \u092D\u0940\u0924\u0930 20 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [
        {
          en: "Where rest is very hard to give because of the work, and personal cooling is supplied and used instead.",
          hi: "\u091C\u0939\u093E\u0901 \u0915\u093E\u092E \u0915\u0940 \u092A\u094D\u0930\u0915\u0943\u0924\u093F \u0938\u0947 \u0906\u0930\u093E\u092E \u0926\u0947\u0928\u093E \u092C\u0939\u0941\u0924 \u0915\u0920\u093F\u0928 \u0939\u094B \u0914\u0930 \u0909\u0938\u0915\u0940 \u091C\u0917\u0939 \u0928\u093F\u091C\u0940 \u0920\u0902\u0921\u0915 \u0915\u093E \u0938\u093E\u092E\u093E\u0928 \u0926\u093F\u092F\u093E \u0914\u0930 \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 \u0915\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u094B\u0964"
        }
      ],
      support: [
        {
          article: "\uC0B0\uC5C5\uC548\uC804\uBCF4\uAC74\uAE30\uC900\uC5D0 \uAD00\uD55C \uADDC\uCE59, Article 559(4)",
          quote: {
            lang: "ko",
            text: "31\uB3C4 \uC774\uC0C1\uC774 \uB418\uB294 \uC791\uC5C5\uC7A5\uC18C\uC5D0\uC11C\uC758 \uC7A5\uC2DC\uAC04 \uC791\uC5C5\uC744 \uB9D0\uD55C\uB2E4."
          },
          translation: {
            en: '["Heat-wave work"] means prolonged work at a workplace where [the apparent temperature] is 31 degrees or more.',
            hi: '["\u0932\u0942 \u092E\u0947\u0902 \u0915\u093E\u092E"] \u0915\u093E \u092E\u0924\u0932\u092C \u0939\u0948 \u0910\u0938\u0947 \u0915\u093E\u0930\u094D\u092F\u0938\u094D\u0925\u0932 \u092A\u0930 \u0932\u0902\u092C\u0947 \u0938\u092E\u092F \u0915\u093E \u0915\u093E\u092E \u091C\u0939\u093E\u0901 [\u092E\u0939\u0938\u0942\u0938 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u093E \u0924\u093E\u092A\u092E\u093E\u0928] 31 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B\u0964',
            status: "machine-drafted"
          },
          source: {
            url: "https://www.law.go.kr/\uBC95\uB839/\uC0B0\uC5C5\uC548\uC804\uBCF4\uAC74\uAE30\uC900\uC5D0\uAD00\uD55C\uADDC\uCE59/\uC81C559\uC870",
            sha256: "2f834cb31fc12e16265167f822001362fbc6efce913844197058daefff0994fd",
            readOn: "2026-12-24",
            file: "kr/full.html"
          }
        },
        {
          article: "\uC0B0\uC5C5\uC548\uC804\uBCF4\uAC74\uAE30\uC900\uC5D0 \uAD00\uD55C \uADDC\uCE59, Article 560(3), proviso",
          quote: {
            lang: "ko",
            text: "\uB2E4\uB9CC, \uC791\uC5C5\uC758 \uC131\uC9C8\uC0C1 \uD734\uC2DD\uC744 \uBD80\uC5EC\uD558\uAE30 \uB9E4\uC6B0 \uACE4\uB780\uD558\uC5EC \uAC1C\uC778\uC6A9 \uB0C9\uBC29 \uB610\uB294 \uD1B5\uD48D\uC7A5\uCE58\uB97C \uC9C0\uAE09\u318D\uAC00\uB3D9\uD558\uAC70\uB098 \uAC1C\uC778\uC6A9 \uBCF4\uB0C9\uC7A5\uAD6C\uB97C \uC9C0\uAE09\u318D\uCC29\uC6A9\uD558\uAC8C \uD558\uB294 \uB4F1\uC73C\uB85C \uADFC\uB85C\uC790\uC758 \uCCB4\uC628 \uC0C1\uC2B9\uC744 \uC904\uC77C \uC218 \uC788\uB294 \uC870\uCE58\uB97C \uD55C \uACBD\uC6B0\uC5D0\uB294 \uADF8\uB807\uC9C0 \uC54A\uB2E4."
          },
          translation: {
            en: "This does not apply where, because rest is very hard to give owing to the nature of the work, measures that limit the rise in body temperature have been taken, such as supplying and running personal cooling or ventilation devices or having workers wear personal cooling gear.",
            hi: "\u0915\u093E\u092E \u0915\u0940 \u092A\u094D\u0930\u0915\u0943\u0924\u093F \u0915\u0947 \u0915\u093E\u0930\u0923 \u0906\u0930\u093E\u092E \u0926\u0947\u0928\u093E \u092C\u0939\u0941\u0924 \u0915\u0920\u093F\u0928 \u0939\u094B \u0914\u0930 \u0928\u093F\u091C\u0940 \u0920\u0902\u0921\u0915 \u092F\u093E \u0939\u0935\u093E \u0915\u0947 \u0909\u092A\u0915\u0930\u0923 \u0926\u0947\u0915\u0930 \u091A\u0932\u093E\u090F \u0917\u090F \u0939\u094B\u0902, \u092F\u093E \u0936\u0930\u0940\u0930 \u0920\u0902\u0921\u093E \u0930\u0916\u0928\u0947 \u0915\u093E \u0928\u093F\u091C\u0940 \u0938\u093E\u092E\u093E\u0928 \u092A\u0939\u0928\u093E\u092F\u093E \u0917\u092F\u093E \u0939\u094B, \u091C\u093F\u0938\u0938\u0947 \u0936\u0930\u0940\u0930 \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928 \u092C\u0922\u093C\u0928\u093E \u0918\u091F\u0947, \u0924\u094B \u092F\u0939 \u0932\u093E\u0917\u0942 \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u093E\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.law.go.kr/\uBC95\uB839/\uC0B0\uC5C5\uC548\uC804\uBCF4\uAC74\uAE30\uC900\uC5D0\uAD00\uD55C\uADDC\uCE59/\uC81C560\uC870",
            sha256: "2f834cb31fc12e16265167f822001362fbc6efce913844197058daefff0994fd",
            readOn: "2026-12-24",
            file: "kr/full.html"
          }
        }
      ]
    },
    {
      id: "kr-560-2",
      article: "\uC0B0\uC5C5\uC548\uC804\uBCF4\uAC74\uAE30\uC900\uC5D0 \uAD00\uD55C \uADDC\uCE59, Article 560(2)",
      quote: {
        lang: "ko",
        text: "\uC0AC\uC5C5\uC8FC\uB294 \uADFC\uB85C\uC790\uAC00 \uD3ED\uC5FC\uC791\uC5C5\uC744 \uD558\uB294 \uACBD\uC6B0\uC5D0\uB294 \uB2E4\uC74C \uAC01 \uD638\uC758 \uC5B4\uB290 \uD558\uB098 \uC774\uC0C1\uC5D0 \uD574\uB2F9\uD558\uB294 \uC870\uCE58\uB97C \uD574\uC57C \uD55C\uB2E4."
      },
      translation: {
        en: "Where workers do heat-wave work, the employer shall take one or more of the following measures. [1. cooling or ventilation; 2. changing the hours or otherwise cutting exposure; 3. suitable rest]",
        hi: "\u0915\u093E\u092E\u0917\u093E\u0930 \u0932\u0942 \u092E\u0947\u0902 \u0915\u093E\u092E \u0915\u0930\u0947\u0902 \u0924\u094B \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0928\u0940\u091A\u0947 \u0926\u093F\u090F \u0909\u092A\u093E\u092F\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u090F\u0915 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0915\u0930\u0947\u0917\u093E\u0964 [1. \u0920\u0902\u0921\u0915 \u092F\u093E \u0939\u0935\u093E \u0915\u093E \u0907\u0902\u0924\u091C\u093C\u093E\u092E; 2. \u0915\u093E\u092E \u0915\u093E \u0938\u092E\u092F \u092C\u0926\u0932\u0928\u093E \u092F\u093E \u0917\u0930\u094D\u092E\u0940 \u0938\u0947 \u0938\u093E\u092E\u0928\u093E \u0918\u091F\u093E\u0928\u093E; 3. \u0909\u091A\u093F\u0924 \u0906\u0930\u093E\u092E]",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.law.go.kr/\uBC95\uB839/\uC0B0\uC5C5\uC548\uC804\uBCF4\uAC74\uAE30\uC900\uC5D0\uAD00\uD55C\uADDC\uCE59/\uC81C560\uC870",
        sha256: "2f834cb31fc12e16265167f822001362fbc6efce913844197058daefff0994fd",
        readOn: "2026-12-24",
        file: "kr/full.html"
      },
      when: {
        all: [
          {
            setting: {
              longWork: true
            }
          },
          {
            measure: "kma_apparent_c",
            op: "gte",
            value: 31,
            unit: "C",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "one-of",
        strength: "required",
        text: {
          en: "cooling, changed hours or rest (at least one)",
          hi: "\u0920\u0902\u0921\u0915, \u092C\u0926\u0932\u093E \u0939\u0941\u0906 \u0938\u092E\u092F \u092F\u093E \u0906\u0930\u093E\u092E (\u0915\u092E \u0938\u0947 \u0915\u092E \u090F\u0915)"
        }
      },
      exceptions: [],
      support: [
        {
          article: "\uC0B0\uC5C5\uC548\uC804\uBCF4\uAC74\uAE30\uC900\uC5D0 \uAD00\uD55C \uADDC\uCE59, Article 559(4)",
          quote: {
            lang: "ko",
            text: "31\uB3C4 \uC774\uC0C1\uC774 \uB418\uB294 \uC791\uC5C5\uC7A5\uC18C\uC5D0\uC11C\uC758 \uC7A5\uC2DC\uAC04 \uC791\uC5C5\uC744 \uB9D0\uD55C\uB2E4."
          },
          translation: {
            en: '["Heat-wave work"] means prolonged work at a workplace where [the apparent temperature] is 31 degrees or more.',
            hi: '["\u0932\u0942 \u092E\u0947\u0902 \u0915\u093E\u092E"] \u0915\u093E \u092E\u0924\u0932\u092C \u0939\u0948 \u0910\u0938\u0947 \u0915\u093E\u0930\u094D\u092F\u0938\u094D\u0925\u0932 \u092A\u0930 \u0932\u0902\u092C\u0947 \u0938\u092E\u092F \u0915\u093E \u0915\u093E\u092E \u091C\u0939\u093E\u0901 [\u092E\u0939\u0938\u0942\u0938 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u093E \u0924\u093E\u092A\u092E\u093E\u0928] 31 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B\u0964',
            status: "machine-drafted"
          },
          source: {
            url: "https://www.law.go.kr/\uBC95\uB839/\uC0B0\uC5C5\uC548\uC804\uBCF4\uAC74\uAE30\uC900\uC5D0\uAD00\uD55C\uADDC\uCE59/\uC81C559\uC870",
            sha256: "2f834cb31fc12e16265167f822001362fbc6efce913844197058daefff0994fd",
            readOn: "2026-12-24",
            file: "kr/full.html"
          }
        }
      ]
    }
  ],
  notes: [
    "Articles 560(2) and 560(3) were inserted on 17 July 2025.",
    "If cooling or changed hours leave the work at 31 \xB0C or more, suitable rest must be given (Article 560(2), second sentence).",
    "The summer formula of the Korean weather agency is used. The agency publishes this measure for May to September."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/kr-2025.json",
    lawyerReviewed: false
  }
};

// data/rules/niosh-2016.json
var niosh_2016_default = {
  id: "niosh-2016",
  law: "niosh",
  country: "US",
  name: {
    en: "Health limit (NIOSH, not a law)",
    hi: "\u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F \u0938\u0940\u092E\u093E (NIOSH, \u0915\u093E\u0928\u0942\u0928 \u0928\u0939\u0940\u0902)"
  },
  instrument: "NIOSH Publication 2016-106, Criteria for a Recommended Standard: Occupational Exposure to Heat and Hot Environments",
  authority: "US National Institute for Occupational Safety and Health",
  kind: "guidance",
  inForce: {
    from: "2016-02-01",
    to: null
  },
  scope: {
    en: "A recommendation for healthy workers in ordinary clothes. It binds no one.",
    hi: "\u0938\u093E\u0927\u093E\u0930\u0923 \u0915\u092A\u0921\u093C\u094B\u0902 \u092E\u0947\u0902 \u0938\u094D\u0935\u0938\u094D\u0925 \u0915\u093E\u092E\u0917\u093E\u0930\u094B\u0902 \u0915\u0947 \u0932\u093F\u090F \u0938\u093F\u092B\u093C\u093E\u0930\u093F\u0936\u0964 \u092F\u0939 \u0915\u093F\u0938\u0940 \u092A\u0930 \u092C\u093E\u0927\u094D\u092F\u0915\u093E\u0930\u0940 \u0928\u0939\u0940\u0902\u0964"
  },
  legalMeasure: {
    en: "WBGT averaged over one hour, against a limit that falls as the work gets harder.",
    hi: "\u090F\u0915 \u0918\u0902\u091F\u0947 \u0915\u093E \u0914\u0938\u0924 WBGT, \u0910\u0938\u0940 \u0938\u0940\u092E\u093E \u0915\u0947 \u092E\u0941\u0915\u093E\u092C\u0932\u0947 \u091C\u094B \u0915\u093E\u092E \u092D\u093E\u0930\u0940 \u0939\u094B\u0928\u0947 \u092A\u0930 \u0918\u091F\u0924\u0940 \u0939\u0948\u0964"
  },
  clauses: [
    {
      id: "niosh-rel",
      article: "NIOSH Publication 2016-106, section 8.1, page 93",
      quote: {
        lang: "en",
        text: "REL [\xB0C-WBGT] = 56.7 \u2212 11.5 log10 M [W]"
      },
      translation: {
        en: "REL [\xB0C-WBGT] = 56.7 \u2212 11.5 log10 M [W]",
        hi: "REL [\xB0C-WBGT] = 56.7 \u2212 11.5 log10 M [W]",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.cdc.gov/niosh/docs/2016-106/pdfs/2016-106.pdf",
        sha256: "db50cd0d8c9ac921e6eacad550ba9ed34629891ace4035ccbeffc44fd8ba5ea3",
        readOn: "2026-12-24",
        file: "niosh2/n.pdf"
      },
      when: {
        all: [
          {
            setting: {
              usedToHeat: true
            }
          },
          {
            nioshLimit: "REL"
          }
        ]
      },
      duty: {
        kind: "limit-exceeded",
        strength: "recommended",
        text: {
          en: "over the health limit for people used to the heat",
          hi: "\u0917\u0930\u094D\u092E\u0940 \u0915\u0947 \u0906\u0926\u0940 \u0932\u094B\u0917\u094B\u0902 \u0915\u0940 \u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F \u0938\u0940\u092E\u093E \u0938\u0947 \u090A\u092A\u0930"
        }
      },
      exceptions: []
    },
    {
      id: "niosh-ral",
      article: "NIOSH Publication 2016-106, section 8.1, page 93",
      quote: {
        lang: "en",
        text: "RAL [\xB0C-WBGT] = 59.9 \u2212 14.1 log10 M [W]"
      },
      translation: {
        en: "RAL [\xB0C-WBGT] = 59.9 \u2212 14.1 log10 M [W]",
        hi: "RAL [\xB0C-WBGT] = 59.9 \u2212 14.1 log10 M [W]",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.cdc.gov/niosh/docs/2016-106/pdfs/2016-106.pdf",
        sha256: "db50cd0d8c9ac921e6eacad550ba9ed34629891ace4035ccbeffc44fd8ba5ea3",
        readOn: "2026-12-24",
        file: "niosh2/n.pdf"
      },
      when: {
        all: [
          {
            setting: {
              usedToHeat: false
            }
          },
          {
            nioshLimit: "RAL"
          }
        ]
      },
      duty: {
        kind: "limit-exceeded",
        strength: "recommended",
        text: {
          en: "over the health limit for people new to the heat",
          hi: "\u0917\u0930\u094D\u092E\u0940 \u092E\u0947\u0902 \u0928\u090F \u0932\u094B\u0917\u094B\u0902 \u0915\u0940 \u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F \u0938\u0940\u092E\u093E \u0938\u0947 \u090A\u092A\u0930"
        }
      },
      exceptions: []
    }
  ],
  notes: [
    "This line is here because a law that asks for nothing at some hour says nothing about health at that hour.",
    "Work rates: light 180 W, moderate 300 W, heavy 415 W, very heavy 520 W, for a 70 kg worker (Oregon's Appendix A, Table 1.1, reprinting federal OSHA).",
    "The printed limits assume ordinary clothing. Overalls or rain suits lower them.",
    "Read through the Internet Archive, because the original address refused the download."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/niosh-2016.json",
    lawyerReviewed: false
  }
};

// data/rules/qa-2021.json
var qa_2021_default = {
  id: "qa-2021",
  law: "qa",
  country: "QA",
  name: {
    en: "Qatar",
    hi: "\u0915\u093C\u0924\u0930"
  },
  instrument: "Ministerial Decision 17 of 2021 on precautions to protect workers from heat stress",
  authority: "Minister of Administrative Development, Labour and Social Affairs",
  kind: "binding",
  inForce: {
    from: "2021-05-27",
    to: null
  },
  scope: {
    en: "Workplaces in Qatar. The midday ban is for work in the sun or in open places without shade and ventilation. Oil and gas projects are left out.",
    hi: "\u0915\u093C\u0924\u0930 \u0915\u0947 \u0915\u093E\u0930\u094D\u092F\u0938\u094D\u0925\u0932\u0964 \u0926\u094B\u092A\u0939\u0930 \u0915\u0940 \u0930\u094B\u0915 \u0927\u0942\u092A \u092E\u0947\u0902 \u092F\u093E \u092C\u093F\u0928\u093E \u091B\u093E\u092F\u093E \u0914\u0930 \u0939\u0935\u093E \u0935\u093E\u0932\u0940 \u0916\u0941\u0932\u0940 \u091C\u0917\u0939\u094B\u0902 \u0915\u0947 \u0915\u093E\u092E \u0915\u0947 \u0932\u093F\u090F \u0939\u0948\u0964 \u0924\u0947\u0932 \u0914\u0930 \u0917\u0948\u0938 \u092A\u0930\u093F\u092F\u094B\u091C\u0928\u093E\u090F\u0901 \u092C\u093E\u0939\u0930 \u0939\u0948\u0902\u0964"
  },
  legalMeasure: {
    en: "The WBGT announced by the Ministry, or read by the company on site with an approved device.",
    hi: "\u092E\u0902\u0924\u094D\u0930\u093E\u0932\u092F \u0915\u093E \u0918\u094B\u0937\u093F\u0924 WBGT, \u092F\u093E \u0915\u0902\u092A\u0928\u0940 \u0915\u093E \u092E\u094C\u0915\u0947 \u092A\u0930 \u092E\u093E\u0928\u094D\u092F \u092F\u0902\u0924\u094D\u0930 \u0938\u0947 \u092A\u0922\u093C\u093E WBGT\u0964"
  },
  clauses: [
    {
      id: "qa-4-9",
      article: "Ministerial Decision 17 of 2021, Article 4(9)",
      quote: {
        lang: "ar",
        text: "\u0631\u0635\u062F \u0648\u062A\u0633\u062C\u064A\u0644 \u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0638\u0631\u0648\u0641 \u0627\u0644\u0645\u0646\u0627\u062E\u064A\u0629 \u0641\u064A \u0645\u0643\u0627\u0646 \u0627\u0644\u0639\u0645\u0644\u060C \u0648\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0639\u0645\u0644 \u0641\u064A \u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u062A\u064A \u064A\u0632\u064A\u062F \u0645\u0624\u0634\u0631 \u0627\u0644\u062D\u0631\u0627\u0631\u0629 \u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u0628\u064F\u0635\u064A\u0644\u0645\u0629 \u0627\u0644\u0631\u0637\u0628\u0629 \u0627\u0644\u0643\u0631\u0648\u064A\u0629 \u0639\u0644\u0649 (32,1) \u062F\u0631\u062C\u0629."
      },
      translation: {
        en: "Monitor and record the climatic conditions at the workplace, and stop work in workplaces where the wet-bulb globe temperature index exceeds (32.1) degrees.",
        hi: "\u0915\u093E\u0930\u094D\u092F\u0938\u094D\u0925\u0932 \u0915\u0940 \u092E\u094C\u0938\u092E\u0940 \u0938\u094D\u0925\u093F\u0924\u093F \u092A\u0930 \u0928\u091C\u093C\u0930 \u0930\u0916\u0928\u093E \u0914\u0930 \u0909\u0938\u0947 \u0926\u0930\u094D\u091C \u0915\u0930\u0928\u093E, \u0914\u0930 \u091C\u093F\u0928 \u0915\u093E\u0930\u094D\u092F\u0938\u094D\u0925\u0932\u094B\u0902 \u092A\u0930 \u0935\u0947\u091F-\u092C\u0932\u094D\u092C \u0917\u094D\u0932\u094B\u092C \u0924\u093E\u092A\u092E\u093E\u0928 \u0938\u0942\u091A\u0915\u093E\u0902\u0915 (32.1) \u0921\u093F\u0917\u094D\u0930\u0940 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B \u0935\u0939\u093E\u0901 \u0915\u093E\u092E \u0930\u094B\u0915\u0928\u093E\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://almeezan.qa/legislations/ministerial-decision/2021/17/general",
        sha256: "cd7f4f3e170676615d3c9f229450d1ec3f5e0519ca71a3837b869c369dc2eb85",
        readOn: "2026-12-24",
        file: "qa-ar/legislation.json"
      },
      when: {
        measure: "wbgt_c",
        op: "gt",
        value: 32.1,
        unit: "C",
        averaging: "instant"
      },
      duty: {
        kind: "stop",
        strength: "required",
        text: {
          en: "stop work",
          hi: "\u0915\u093E\u092E \u0930\u094B\u0915\u0928\u093E"
        }
      },
      exceptions: [
        {
          en: "Companies working on oil and gas projects are outside this decision (Article 8).",
          hi: "\u0924\u0947\u0932 \u0914\u0930 \u0917\u0948\u0938 \u092A\u0930\u093F\u092F\u094B\u091C\u0928\u093E\u0913\u0902 \u0915\u0940 \u0915\u0902\u092A\u0928\u093F\u092F\u093E\u0901 \u0907\u0938 \u092B\u093C\u0948\u0938\u0932\u0947 \u0915\u0947 \u092C\u093E\u0939\u0930 \u0939\u0948\u0902 (\u0905\u0928\u0941\u091A\u094D\u091B\u0947\u0926 8)\u0964"
        }
      ],
      support: [
        {
          article: "Ministerial Decision 17 of 2021, Article 8",
          quote: {
            lang: "ar",
            text: "\u0644\u0627 \u062A\u0633\u0631\u064A \u0623\u062D\u0643\u0627\u0645 \u0647\u0630\u0627 \u0627\u0644\u0642\u0631\u0627\u0631 \u0639\u0644\u0649 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u062A\u064A \u062A\u0624\u062F\u064A\u0647\u0627 \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0639\u0645\u0644 \u0641\u064A \u0645\u0634\u0631\u0648\u0639\u0627\u062A \u0627\u0644\u0646\u0641\u0637 \u0648\u0627\u0644\u063A\u0627\u0632"
          },
          translation: {
            en: "The provisions of this Decision do not apply to work done by companies working on oil and gas projects.",
            hi: "\u0907\u0938 \u092B\u093C\u0948\u0938\u0932\u0947 \u0915\u0947 \u0928\u093F\u092F\u092E \u0909\u0928 \u0915\u0902\u092A\u0928\u093F\u092F\u094B\u0902 \u0915\u0947 \u0915\u093E\u092E \u092A\u0930 \u0932\u093E\u0917\u0942 \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u0947 \u091C\u094B \u0924\u0947\u0932 \u0914\u0930 \u0917\u0948\u0938 \u092A\u0930\u093F\u092F\u094B\u091C\u0928\u093E\u0913\u0902 \u092E\u0947\u0902 \u0915\u093E\u092E \u0915\u0930\u0924\u0940 \u0939\u0948\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://almeezan.qa/legislations/ministerial-decision/2021/17/general",
            sha256: "cd7f4f3e170676615d3c9f229450d1ec3f5e0519ca71a3837b869c369dc2eb85",
            readOn: "2026-12-24",
            file: "qa-ar/legislation.json"
          }
        }
      ]
    },
    {
      id: "qa-2",
      article: "Ministerial Decision 17 of 2021, Article 2",
      quote: {
        lang: "ar",
        text: "\u062A\u064F\u062D\u062F\u062F \u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0639\u0645\u0644\u060C \u0644\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u062A\u064A \u062A\u0624\u062F\u0649 \u062A\u062D\u062A \u0627\u0644\u0634\u0645\u0633 \u0623\u0648 \u0641\u064A \u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0645\u0643\u0634\u0648\u0641\u0629 \u0648\u0641\u064A \u063A\u064A\u0631 \u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0645\u0638\u0644\u0644\u0629 \u0648\u0627\u0644\u0645\u0632\u0648\u062F\u0629 \u0628\u0627\u0644\u062A\u0647\u0648\u064A\u0629\u060C \u062E\u0644\u0627\u0644 \u0627\u0644\u0645\u062F\u0629 \u0645\u0646 (1) \u064A\u0648\u0646\u064A\u0648 \u0648\u062D\u062A\u0649 (15) \u0633\u0628\u062A\u0645\u0628\u0631 \u0645\u0646 \u0643\u0644 \u0639\u0627\u0645\u060C \u0628\u062D\u064A\u062B \u0644\u0627 \u064A\u062C\u0648\u0632 \u0645\u0628\u0627\u0634\u0631\u0629 \u0627\u0644\u0639\u0645\u0644 \u0641\u064A \u0627\u0644\u0641\u062A\u0631\u0629 \u0645\u0646 \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0639\u0627\u0634\u0631\u0629 \u0635\u0628\u0627\u062D\u0627\u064B \u062D\u062A\u0649 \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629 \u0648\u0627\u0644\u0646\u0635\u0641 \u0645\u0633\u0627\u0621\u064B."
      },
      translation: {
        en: "For work done under the sun, or in open workplaces that are not shaded and ventilated, working hours from 1 June to 15 September each year are set so that work may not be carried out from ten in the morning until half past three in the afternoon.",
        hi: "\u0927\u0942\u092A \u092E\u0947\u0902 \u092F\u093E \u0910\u0938\u0940 \u0916\u0941\u0932\u0940 \u091C\u0917\u0939\u094B\u0902 \u092A\u0930 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u093E\u092E \u0915\u0947 \u0932\u093F\u090F \u091C\u094B \u091B\u093E\u092F\u093E\u0926\u093E\u0930 \u0914\u0930 \u0939\u0935\u093E\u0926\u093E\u0930 \u0928\u0939\u0940\u0902 \u0939\u0948\u0902, \u0939\u0930 \u0938\u093E\u0932 1 \u091C\u0942\u0928 \u0938\u0947 15 \u0938\u093F\u0924\u0902\u092C\u0930 \u0924\u0915 \u0915\u093E\u092E \u0915\u0947 \u0918\u0902\u091F\u0947 \u0910\u0938\u0947 \u0924\u092F \u0939\u094B\u0902\u0917\u0947 \u0915\u093F \u0938\u0941\u092C\u0939 \u0926\u0938 \u092C\u091C\u0947 \u0938\u0947 \u0926\u094B\u092A\u0939\u0930 \u0938\u093E\u0922\u093C\u0947 \u0924\u0940\u0928 \u092C\u091C\u0947 \u0924\u0915 \u0915\u093E\u092E \u0928\u0939\u0940\u0902 \u0915\u093F\u092F\u093E \u091C\u093E \u0938\u0915\u0924\u093E\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://almeezan.qa/legislations/ministerial-decision/2021/17/general",
        sha256: "cd7f4f3e170676615d3c9f229450d1ec3f5e0519ca71a3837b869c369dc2eb85",
        readOn: "2026-12-24",
        file: "qa-ar/legislation.json"
      },
      when: {
        all: [
          {
            setting: {
              where: [
                "outdoor-sun"
              ]
            }
          },
          {
            season: {
              from: "06-01",
              to: "09-15"
            }
          },
          {
            clock: {
              from: "10:00",
              to: "15:30"
            }
          }
        ]
      },
      duty: {
        kind: "stop",
        strength: "required",
        text: {
          en: "no work from 10:00 to 15:30",
          hi: "10:00 \u0938\u0947 15:30 \u0924\u0915 \u0915\u093E\u092E \u0928\u0939\u0940\u0902"
        }
      },
      exceptions: [
        {
          en: "Companies working on oil and gas projects are outside this decision (Article 8).",
          hi: "\u0924\u0947\u0932 \u0914\u0930 \u0917\u0948\u0938 \u092A\u0930\u093F\u092F\u094B\u091C\u0928\u093E\u0913\u0902 \u0915\u0940 \u0915\u0902\u092A\u0928\u093F\u092F\u093E\u0901 \u0907\u0938 \u092B\u093C\u0948\u0938\u0932\u0947 \u0915\u0947 \u092C\u093E\u0939\u0930 \u0939\u0948\u0902 (\u0905\u0928\u0941\u091A\u094D\u091B\u0947\u0926 8)\u0964"
        }
      ]
    }
  ],
  notes: [
    "The Arabic says 'exceeds'. The ILO's table of thresholds prints the same number with 'at least'.",
    "The ministry's announced value may differ from any estimate made here."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/qa-2021.json",
    lawyerReviewed: false
  }
};

// data/rules/sg-2023.json
var sg_2023_default = {
  id: "sg-2023",
  law: "sg",
  country: "SG",
  name: {
    en: "Singapore",
    hi: "\u0938\u093F\u0902\u0917\u093E\u092A\u0941\u0930"
  },
  instrument: "Enhanced measures to reduce heat stress for outdoor workers, 24 October 2023",
  authority: "Ministry of Manpower",
  kind: "regulator",
  inForce: {
    from: "2023-10-24",
    to: "2024-09-05"
  },
  scope: {
    en: "Outdoor work, meaning work mostly in the open without permanent shade.",
    hi: "\u092C\u093E\u0939\u0930 \u0915\u093E \u0915\u093E\u092E, \u092F\u093E\u0928\u0940 \u091C\u093C\u094D\u092F\u093E\u0926\u093E\u0924\u0930 \u0916\u0941\u0932\u0947 \u092E\u0947\u0902, \u092C\u093F\u0928\u093E \u0938\u094D\u0925\u093E\u092F\u0940 \u091B\u093E\u092F\u093E \u0915\u0947\u0964"
  },
  covers: {
    where: [
      "outdoor-sun"
    ],
    reason: {
      en: "These measures are for outdoor work.",
      hi: "\u092F\u0947 \u0909\u092A\u093E\u092F \u092C\u093E\u0939\u0930 \u0915\u0947 \u0915\u093E\u092E \u0915\u0947 \u0932\u093F\u090F \u0939\u0948\u0902\u0964"
    }
  },
  legalMeasure: {
    en: "WBGT read every hour. Large construction sites, shipyards and the process industry need a meter on site; others may use the myENV app.",
    hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 \u092A\u0922\u093C\u093E \u0917\u092F\u093E WBGT\u0964 \u092C\u0921\u093C\u0947 \u0928\u093F\u0930\u094D\u092E\u093E\u0923 \u0938\u094D\u0925\u0932, \u0936\u093F\u092A\u092F\u093E\u0930\u094D\u0921 \u0914\u0930 \u092A\u094D\u0930\u094B\u0938\u0947\u0938 \u0909\u0926\u094D\u092F\u094B\u0917 \u0915\u094B \u092E\u094C\u0915\u0947 \u092A\u0930 \u092E\u0940\u091F\u0930 \u091A\u093E\u0939\u093F\u090F; \u092C\u093E\u0915\u0940 myENV \u0910\u092A \u0926\u0947\u0916 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964"
  },
  clauses: [
    {
      id: "sg-2023-10",
      article: "MOM press release, 24 October 2023, paragraph 4",
      quote: {
        lang: "en",
        text: "is 32 or higher, a minimum rest break of 10 minutes hourly under shade has to be provided to workers carrying out heavy physical activities."
      },
      translation: {
        en: "is 32 or higher, a minimum rest break of 10 minutes hourly under shade has to be provided to workers carrying out heavy physical activities.",
        hi: "WBGT 32 \u092F\u093E \u0909\u0938\u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B \u0924\u094B \u092D\u093E\u0930\u0940 \u0936\u093E\u0930\u0940\u0930\u093F\u0915 \u0915\u093E\u092E \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u094B\u0902 \u0915\u094B \u091B\u093E\u092F\u093E \u092E\u0947\u0902 \u0939\u0930 \u0918\u0902\u091F\u0947 \u0915\u092E \u0938\u0947 \u0915\u092E 10 \u092E\u093F\u0928\u091F \u0915\u093E \u0906\u0930\u093E\u092E \u0926\u0947\u0928\u093E \u0939\u094B\u0917\u093E\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.mom.gov.sg/newsroom/press-releases/2023/1024-enhanced-measures-to-reduce-heat-stress-for-outdoor-workers",
        sha256: "ee10f03e2e0d467df97110fdf3e48c18ebd2d683e2dfaa9e5c8feea745185e6e",
        readOn: "2026-12-24",
        file: "sg/mom-press-2023-10-24.html"
      },
      when: {
        all: [
          {
            setting: {
              work: [
                "heavy",
                "very-heavy"
              ]
            }
          },
          {
            measure: "wbgt_c",
            op: "gte",
            value: 32,
            unit: "C",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 10,
        everyMinutes: 60,
        paid: true,
        mayBeSplit: false,
        mayBeCombined: false,
        existingBreaksCount: true,
        text: {
          en: "10 minutes' rest every hour",
          hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 10 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [],
      support: [
        {
          article: "MOM FAQ, splitting the break",
          quote: {
            lang: "en",
            text: "No, the rest duration should be continuous and not broken into shorter durations."
          },
          translation: {
            en: "No, the rest duration should be continuous and not broken into shorter durations.",
            hi: "\u0928\u0939\u0940\u0902, \u0906\u0930\u093E\u092E \u0932\u0917\u093E\u0924\u093E\u0930 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F, \u0909\u0938\u0947 \u091B\u094B\u091F\u0947 \u091F\u0941\u0915\u0921\u093C\u094B\u0902 \u092E\u0947\u0902 \u0928\u0939\u0940\u0902 \u092C\u093E\u0901\u091F\u0928\u093E \u091A\u093E\u0939\u093F\u090F\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        },
        {
          article: "MOM FAQ, 100 minutes of work then 20 of rest",
          quote: {
            lang: "en",
            text: "No, the hourly rest break should be adhered to."
          },
          translation: {
            en: "No, the hourly rest break should be adhered to.",
            hi: "\u0928\u0939\u0940\u0902, \u0939\u0930 \u0918\u0902\u091F\u0947 \u0915\u0947 \u0906\u0930\u093E\u092E \u0915\u093E \u092A\u093E\u0932\u0928 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        },
        {
          article: "MOM FAQ, a scheduled 15-minute tea break",
          quote: {
            lang: "en",
            text: "No, if workers are already given tea break for a particular hour of work, you do not need to provide additional paid rest break to mitigate heat stress."
          },
          translation: {
            en: "No, if workers are already given tea break for a particular hour of work, you do not need to provide additional paid rest break to mitigate heat stress.",
            hi: "\u0928\u0939\u0940\u0902, \u0905\u0917\u0930 \u0915\u093E\u092E \u0915\u0947 \u0909\u0938 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 \u091A\u093E\u092F \u0915\u093E \u0935\u093F\u0930\u093E\u092E \u092A\u0939\u0932\u0947 \u0938\u0947 \u0926\u093F\u092F\u093E \u091C\u093E \u0930\u0939\u093E \u0939\u0948 \u0924\u094B \u0917\u0930\u094D\u092E\u0940 \u0915\u0947 \u0932\u093F\u090F \u0905\u0932\u0917 \u0938\u0947 \u092D\u0941\u0917\u0924\u093E\u0928 \u0935\u093E\u0932\u093E \u0906\u0930\u093E\u092E \u0926\u0947\u0928\u093E \u091C\u093C\u0930\u0942\u0930\u0940 \u0928\u0939\u0940\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        },
        {
          article: "MOM FAQ, whether the breaks are paid",
          quote: {
            lang: "en",
            text: "Yes, the rest breaks should be considered paid working hours as workers may continue to take direction from employers during this period."
          },
          translation: {
            en: "Yes, the rest breaks should be considered paid working hours as workers may continue to take direction from employers during this period.",
            hi: "\u0939\u093E\u0901, \u0906\u0930\u093E\u092E \u0915\u0947 \u0907\u0928 \u0935\u093F\u0930\u093E\u092E\u094B\u0902 \u0915\u094B \u092D\u0941\u0917\u0924\u093E\u0928 \u0935\u093E\u0932\u093E \u0915\u093E\u092E \u0915\u093E \u0938\u092E\u092F \u092E\u093E\u0928\u093E \u091C\u093E\u090F, \u0915\u094D\u092F\u094B\u0902\u0915\u093F \u0907\u0938 \u0926\u094C\u0930\u093E\u0928 \u092D\u0940 \u0915\u093E\u092E\u0917\u093E\u0930 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u0947 \u0928\u093F\u0930\u094D\u0926\u0947\u0936 \u092E\u0947\u0902 \u0930\u0939 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        }
      ]
    },
    {
      id: "sg-2023-15",
      article: 'MOM press release, 24 October 2023, "Rest", above the table (the table gives 15 minutes an hour for heavy work at WBGT 33 or more)',
      quote: {
        lang: "en",
        text: "It is recommended to provide longer rest periods as the WBGT increases"
      },
      translation: {
        en: "It is recommended to provide longer rest periods as the WBGT increases",
        hi: "WBGT \u092C\u0922\u093C\u0928\u0947 \u092A\u0930 \u0906\u0930\u093E\u092E \u0915\u093E \u0938\u092E\u092F \u0914\u0930 \u0932\u0902\u092C\u093E \u0930\u0916\u0928\u0947 \u0915\u0940 \u0938\u0932\u093E\u0939 \u0926\u0940 \u091C\u093E\u0924\u0940 \u0939\u0948\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.mom.gov.sg/newsroom/press-releases/2023/1024-enhanced-measures-to-reduce-heat-stress-for-outdoor-workers",
        sha256: "ee10f03e2e0d467df97110fdf3e48c18ebd2d683e2dfaa9e5c8feea745185e6e",
        readOn: "2026-12-24",
        file: "sg/mom-press-2023-10-24.html"
      },
      when: {
        all: [
          {
            setting: {
              work: [
                "heavy",
                "very-heavy"
              ]
            }
          },
          {
            measure: "wbgt_c",
            op: "gte",
            value: 33,
            unit: "C",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "rest",
        strength: "recommended",
        minutes: 15,
        everyMinutes: 60,
        paid: true,
        mayBeSplit: false,
        mayBeCombined: false,
        existingBreaksCount: true,
        text: {
          en: "15 minutes' rest every hour (recommended)",
          hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 15 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E (\u0938\u0932\u093E\u0939)"
        }
      },
      exceptions: []
    },
    {
      id: "sg-2023-drink",
      article: 'MOM press release, 24 October 2023, "Drink"',
      quote: {
        lang: "en",
        text: "Rehydrate at least hourly, and drink a recommended intake of 300ml per hour or more depending on the rate of water loss based on work intensity."
      },
      translation: {
        en: "Rehydrate at least hourly, and drink a recommended intake of 300ml per hour or more depending on the rate of water loss based on work intensity.",
        hi: "\u0915\u092E \u0938\u0947 \u0915\u092E \u0939\u0930 \u0918\u0902\u091F\u0947 \u092A\u093E\u0928\u0940 \u092A\u093F\u090F\u0901; \u0915\u093E\u092E \u0915\u0940 \u092E\u0947\u0939\u0928\u0924 \u0915\u0947 \u0939\u093F\u0938\u093E\u092C \u0938\u0947 \u0939\u0930 \u0918\u0902\u091F\u0947 300 \u092E\u093F\u0932\u0940\u0932\u0940\u091F\u0930 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u092A\u0940\u0928\u0947 \u0915\u0940 \u0938\u0932\u093E\u0939 \u0939\u0948\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.mom.gov.sg/newsroom/press-releases/2023/1024-enhanced-measures-to-reduce-heat-stress-for-outdoor-workers",
        sha256: "ee10f03e2e0d467df97110fdf3e48c18ebd2d683e2dfaa9e5c8feea745185e6e",
        readOn: "2026-12-24",
        file: "sg/mom-press-2023-10-24.html"
      },
      when: {
        setting: {
          where: [
            "outdoor-sun"
          ]
        }
      },
      duty: {
        kind: "water",
        strength: "required",
        everyMinutes: 60,
        text: {
          en: "water at least every hour",
          hi: "\u0915\u092E \u0938\u0947 \u0915\u092E \u0939\u0930 \u0918\u0902\u091F\u0947 \u092A\u093E\u0928\u0940"
        }
      },
      exceptions: []
    }
  ],
  notes: [
    "The figures are set by the ministry and enforced through the general duty in the Workplace Safety and Health Act. They are not written in the Act itself.",
    "The ministry's four published answers about breaks: a break may not be split; 20 minutes after 100 minutes of work does not do; a tea break in that hour counts; the breaks are paid time.",
    "In this release hourly drinking has no WBGT value, so it applies at every hour of outdoor work. The value of 31 \xB0C came in September 2024.",
    "The table also recommends rest for light work: 5 to 10 minutes from 32 \xB0C and 10 minutes from 33 \xB0C."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/sg-2023.json",
    lawyerReviewed: false
  }
};

// data/rules/sg-2024.json
var sg_2024_default = {
  id: "sg-2024",
  law: "sg",
  country: "SG",
  name: {
    en: "Singapore",
    hi: "\u0938\u093F\u0902\u0917\u093E\u092A\u0941\u0930"
  },
  instrument: "Heat stress measures for outdoor work, 6 September 2024",
  authority: "Ministry of Manpower",
  kind: "regulator",
  inForce: {
    from: "2024-09-06",
    to: "2026-11-30"
  },
  scope: {
    en: "Outdoor work, meaning work mostly in the open without permanent shade.",
    hi: "\u092C\u093E\u0939\u0930 \u0915\u093E \u0915\u093E\u092E, \u092F\u093E\u0928\u0940 \u091C\u093C\u094D\u092F\u093E\u0926\u093E\u0924\u0930 \u0916\u0941\u0932\u0947 \u092E\u0947\u0902, \u092C\u093F\u0928\u093E \u0938\u094D\u0925\u093E\u092F\u0940 \u091B\u093E\u092F\u093E \u0915\u0947\u0964"
  },
  covers: {
    where: [
      "outdoor-sun"
    ],
    reason: {
      en: "These measures are for outdoor work.",
      hi: "\u092F\u0947 \u0909\u092A\u093E\u092F \u092C\u093E\u0939\u0930 \u0915\u0947 \u0915\u093E\u092E \u0915\u0947 \u0932\u093F\u090F \u0939\u0948\u0902\u0964"
    }
  },
  legalMeasure: {
    en: "WBGT read every hour. Large construction sites, shipyards and the process industry need a meter on site; others may use the myENV app.",
    hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 \u092A\u0922\u093C\u093E \u0917\u092F\u093E WBGT\u0964 \u092C\u0921\u093C\u0947 \u0928\u093F\u0930\u094D\u092E\u093E\u0923 \u0938\u094D\u0925\u0932, \u0936\u093F\u092A\u092F\u093E\u0930\u094D\u0921 \u0914\u0930 \u092A\u094D\u0930\u094B\u0938\u0947\u0938 \u0909\u0926\u094D\u092F\u094B\u0917 \u0915\u094B \u092E\u094C\u0915\u0947 \u092A\u0930 \u092E\u0940\u091F\u0930 \u091A\u093E\u0939\u093F\u090F; \u092C\u093E\u0915\u0940 myENV \u0910\u092A \u0926\u0947\u0916 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964"
  },
  clauses: [
    {
      id: "sg-2024-10",
      article: 'MOM press release, 6 September 2024, Annex table, in bold ("Bold items are required measures")',
      quote: {
        lang: "en",
        text: "Provide hourly rest breaks of a minimum of 10 minutes for heavy physical work activity when WBGT reaches 32\xB0C and above"
      },
      translation: {
        en: "Provide hourly rest breaks of a minimum of 10 minutes for heavy physical work activity when WBGT reaches 32\xB0C and above",
        hi: "WBGT 32 \xB0C \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u092A\u0939\u0941\u0901\u091A\u0947 \u0924\u094B \u092D\u093E\u0930\u0940 \u0936\u093E\u0930\u0940\u0930\u093F\u0915 \u0915\u093E\u092E \u0915\u0947 \u0932\u093F\u090F \u0939\u0930 \u0918\u0902\u091F\u0947 \u0915\u092E \u0938\u0947 \u0915\u092E 10 \u092E\u093F\u0928\u091F \u0915\u093E \u0906\u0930\u093E\u092E \u0926\u0947\u0902\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.mom.gov.sg/newsroom/press-releases/2024/0906-revised-framework-to-guide-employers-and-protect-outdoor-workers-against-heat-stress",
        sha256: "e4d7871a76390e7d332afdbab1edfc24d7ab0e786381316d0b8eb8a311952a9a",
        readOn: "2026-12-24",
        file: "sg/mom-press-2024-09-06.html"
      },
      when: {
        all: [
          {
            setting: {
              work: [
                "heavy",
                "very-heavy"
              ]
            }
          },
          {
            measure: "wbgt_c",
            op: "gte",
            value: 32,
            unit: "C",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 10,
        everyMinutes: 60,
        paid: true,
        mayBeSplit: false,
        mayBeCombined: false,
        existingBreaksCount: true,
        text: {
          en: "10 minutes' rest every hour",
          hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 10 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [],
      support: [
        {
          article: "MOM FAQ, splitting the break",
          quote: {
            lang: "en",
            text: "No, the rest duration should be continuous and not broken into shorter durations."
          },
          translation: {
            en: "No, the rest duration should be continuous and not broken into shorter durations.",
            hi: "\u0928\u0939\u0940\u0902, \u0906\u0930\u093E\u092E \u0932\u0917\u093E\u0924\u093E\u0930 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F, \u0909\u0938\u0947 \u091B\u094B\u091F\u0947 \u091F\u0941\u0915\u0921\u093C\u094B\u0902 \u092E\u0947\u0902 \u0928\u0939\u0940\u0902 \u092C\u093E\u0901\u091F\u0928\u093E \u091A\u093E\u0939\u093F\u090F\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        },
        {
          article: "MOM FAQ, 100 minutes of work then 20 of rest",
          quote: {
            lang: "en",
            text: "No, the hourly rest break should be adhered to."
          },
          translation: {
            en: "No, the hourly rest break should be adhered to.",
            hi: "\u0928\u0939\u0940\u0902, \u0939\u0930 \u0918\u0902\u091F\u0947 \u0915\u0947 \u0906\u0930\u093E\u092E \u0915\u093E \u092A\u093E\u0932\u0928 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        },
        {
          article: "MOM FAQ, a scheduled 15-minute tea break",
          quote: {
            lang: "en",
            text: "No, if workers are already given tea break for a particular hour of work, you do not need to provide additional paid rest break to mitigate heat stress."
          },
          translation: {
            en: "No, if workers are already given tea break for a particular hour of work, you do not need to provide additional paid rest break to mitigate heat stress.",
            hi: "\u0928\u0939\u0940\u0902, \u0905\u0917\u0930 \u0915\u093E\u092E \u0915\u0947 \u0909\u0938 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 \u091A\u093E\u092F \u0915\u093E \u0935\u093F\u0930\u093E\u092E \u092A\u0939\u0932\u0947 \u0938\u0947 \u0926\u093F\u092F\u093E \u091C\u093E \u0930\u0939\u093E \u0939\u0948 \u0924\u094B \u0917\u0930\u094D\u092E\u0940 \u0915\u0947 \u0932\u093F\u090F \u0905\u0932\u0917 \u0938\u0947 \u092D\u0941\u0917\u0924\u093E\u0928 \u0935\u093E\u0932\u093E \u0906\u0930\u093E\u092E \u0926\u0947\u0928\u093E \u091C\u093C\u0930\u0942\u0930\u0940 \u0928\u0939\u0940\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        },
        {
          article: "MOM FAQ, whether the breaks are paid",
          quote: {
            lang: "en",
            text: "Yes, the rest breaks should be considered paid working hours as workers may continue to take direction from employers during this period."
          },
          translation: {
            en: "Yes, the rest breaks should be considered paid working hours as workers may continue to take direction from employers during this period.",
            hi: "\u0939\u093E\u0901, \u0906\u0930\u093E\u092E \u0915\u0947 \u0907\u0928 \u0935\u093F\u0930\u093E\u092E\u094B\u0902 \u0915\u094B \u092D\u0941\u0917\u0924\u093E\u0928 \u0935\u093E\u0932\u093E \u0915\u093E\u092E \u0915\u093E \u0938\u092E\u092F \u092E\u093E\u0928\u093E \u091C\u093E\u090F, \u0915\u094D\u092F\u094B\u0902\u0915\u093F \u0907\u0938 \u0926\u094C\u0930\u093E\u0928 \u092D\u0940 \u0915\u093E\u092E\u0917\u093E\u0930 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u0947 \u0928\u093F\u0930\u094D\u0926\u0947\u0936 \u092E\u0947\u0902 \u0930\u0939 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        },
        {
          article: "MOM press release, 6 September 2024, Annex table, note",
          quote: {
            lang: "en",
            text: "Bold items are required measures that must be implemented at the respective WBGT bands."
          },
          translation: {
            en: "Bold items are required measures that must be implemented at the respective WBGT bands.",
            hi: "\u092E\u094B\u091F\u0947 \u0905\u0915\u094D\u0937\u0930\u094B\u0902 \u0935\u093E\u0932\u0947 \u0909\u092A\u093E\u092F \u091C\u093C\u0930\u0942\u0930\u0940 \u0939\u0948\u0902 \u0914\u0930 \u0909\u0928\u094D\u0939\u0947\u0902 \u0905\u092A\u0928\u0947-\u0905\u092A\u0928\u0947 WBGT \u0938\u094D\u0924\u0930 \u092A\u0930 \u0932\u093E\u0917\u0942 \u0915\u0930\u0928\u093E \u0939\u094B\u0917\u093E\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/newsroom/press-releases/2024/0906-revised-framework-to-guide-employers-and-protect-outdoor-workers-against-heat-stress",
            sha256: "e4d7871a76390e7d332afdbab1edfc24d7ab0e786381316d0b8eb8a311952a9a",
            readOn: "2026-12-24",
            file: "sg/mom-press-2024-09-06.html"
          }
        }
      ]
    },
    {
      id: "sg-2024-15",
      article: 'MOM press release, 6 September 2024, Annex table, column "33 and above", not in bold',
      quote: {
        lang: "en",
        text: "Provide hourly rest breaks of a minimum of 15 minutes for heavy physical work activity"
      },
      translation: {
        en: "Provide hourly rest breaks of a minimum of 15 minutes for heavy physical work activity",
        hi: "\u092D\u093E\u0930\u0940 \u0936\u093E\u0930\u0940\u0930\u093F\u0915 \u0915\u093E\u092E \u0915\u0947 \u0932\u093F\u090F \u0939\u0930 \u0918\u0902\u091F\u0947 \u0915\u092E \u0938\u0947 \u0915\u092E 15 \u092E\u093F\u0928\u091F \u0915\u093E \u0906\u0930\u093E\u092E \u0926\u0947\u0902\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.mom.gov.sg/newsroom/press-releases/2024/0906-revised-framework-to-guide-employers-and-protect-outdoor-workers-against-heat-stress",
        sha256: "e4d7871a76390e7d332afdbab1edfc24d7ab0e786381316d0b8eb8a311952a9a",
        readOn: "2026-12-24",
        file: "sg/mom-press-2024-09-06.html"
      },
      when: {
        all: [
          {
            setting: {
              work: [
                "heavy",
                "very-heavy"
              ]
            }
          },
          {
            measure: "wbgt_c",
            op: "gte",
            value: 33,
            unit: "C",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "rest",
        strength: "recommended",
        minutes: 15,
        everyMinutes: 60,
        paid: true,
        mayBeSplit: false,
        mayBeCombined: false,
        existingBreaksCount: true,
        text: {
          en: "15 minutes' rest every hour (recommended)",
          hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 15 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E (\u0938\u0932\u093E\u0939)"
        }
      },
      exceptions: []
    },
    {
      id: "sg-2024-drink",
      article: 'MOM press release, 6 September 2024, Annex table, column "31 to less than 33", in bold',
      quote: {
        lang: "en",
        text: "Rehydrate at least hourly"
      },
      translation: {
        en: "Rehydrate at least hourly",
        hi: "\u0915\u092E \u0938\u0947 \u0915\u092E \u0939\u0930 \u0918\u0902\u091F\u0947 \u092A\u093E\u0928\u0940 \u092A\u093F\u090F\u0901\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.mom.gov.sg/newsroom/press-releases/2024/0906-revised-framework-to-guide-employers-and-protect-outdoor-workers-against-heat-stress",
        sha256: "e4d7871a76390e7d332afdbab1edfc24d7ab0e786381316d0b8eb8a311952a9a",
        readOn: "2026-12-24",
        file: "sg/mom-press-2024-09-06.html"
      },
      when: {
        measure: "wbgt_c",
        op: "gte",
        value: 31,
        unit: "C",
        averaging: "instant"
      },
      duty: {
        kind: "water",
        strength: "required",
        everyMinutes: 60,
        text: {
          en: "water at least every hour",
          hi: "\u0915\u092E \u0938\u0947 \u0915\u092E \u0939\u0930 \u0918\u0902\u091F\u0947 \u092A\u093E\u0928\u0940"
        }
      },
      exceptions: []
    }
  ],
  notes: [
    "The figures are set by the ministry and enforced through the general duty in the Workplace Safety and Health Act. They are not written in the Act itself.",
    "The ministry's four published answers about breaks: a break may not be split; 20 minutes after 100 minutes of work does not do; a tea break in that hour counts; the breaks are paid time.",
    "The release of 6 September 2024 prints required measures in bold. The 10-minute line is bold and the 15-minute line is not."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/sg-2024.json",
    lawyerReviewed: false
  }
};

// data/rules/sg-2026.json
var sg_2026_default = {
  id: "sg-2026",
  law: "sg",
  country: "SG",
  name: {
    en: "Singapore",
    hi: "\u0938\u093F\u0902\u0917\u093E\u092A\u0941\u0930"
  },
  instrument: "Heat stress measures for outdoor work, effective 1 December 2026",
  authority: "Ministry of Manpower",
  kind: "regulator",
  inForce: {
    from: "2026-12-01",
    to: null
  },
  scope: {
    en: "Outdoor work, meaning work mostly in the open without permanent shade.",
    hi: "\u092C\u093E\u0939\u0930 \u0915\u093E \u0915\u093E\u092E, \u092F\u093E\u0928\u0940 \u091C\u093C\u094D\u092F\u093E\u0926\u093E\u0924\u0930 \u0916\u0941\u0932\u0947 \u092E\u0947\u0902, \u092C\u093F\u0928\u093E \u0938\u094D\u0925\u093E\u092F\u0940 \u091B\u093E\u092F\u093E \u0915\u0947\u0964"
  },
  covers: {
    where: [
      "outdoor-sun"
    ],
    reason: {
      en: "These measures are for outdoor work.",
      hi: "\u092F\u0947 \u0909\u092A\u093E\u092F \u092C\u093E\u0939\u0930 \u0915\u0947 \u0915\u093E\u092E \u0915\u0947 \u0932\u093F\u090F \u0939\u0948\u0902\u0964"
    }
  },
  legalMeasure: {
    en: "WBGT read every hour. Large construction sites, shipyards and the process industry need a meter on site; others may use the myENV app.",
    hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 \u092A\u0922\u093C\u093E \u0917\u092F\u093E WBGT\u0964 \u092C\u0921\u093C\u0947 \u0928\u093F\u0930\u094D\u092E\u093E\u0923 \u0938\u094D\u0925\u0932, \u0936\u093F\u092A\u092F\u093E\u0930\u094D\u0921 \u0914\u0930 \u092A\u094D\u0930\u094B\u0938\u0947\u0938 \u0909\u0926\u094D\u092F\u094B\u0917 \u0915\u094B \u092E\u094C\u0915\u0947 \u092A\u0930 \u092E\u0940\u091F\u0930 \u091A\u093E\u0939\u093F\u090F; \u092C\u093E\u0915\u0940 myENV \u0910\u092A \u0926\u0947\u0916 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964"
  },
  clauses: [
    {
      id: "sg-2026-10",
      article: 'MOM, Heat stress measures for outdoor work, WBGT 32 and above, "Requirement"',
      quote: {
        lang: "en",
        text: "Provide hourly rest breaks of a minimum of 10 minutes for heavy physical work activity when WBGT reaches 32\xB0C and above."
      },
      translation: {
        en: "Provide hourly rest breaks of a minimum of 10 minutes for heavy physical work activity when WBGT reaches 32\xB0C and above.",
        hi: "WBGT 32 \xB0C \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u092A\u0939\u0941\u0901\u091A\u0947 \u0924\u094B \u092D\u093E\u0930\u0940 \u0936\u093E\u0930\u0940\u0930\u093F\u0915 \u0915\u093E\u092E \u0915\u0947 \u0932\u093F\u090F \u0939\u0930 \u0918\u0902\u091F\u0947 \u0915\u092E \u0938\u0947 \u0915\u092E 10 \u092E\u093F\u0928\u091F \u0915\u093E \u0906\u0930\u093E\u092E \u0926\u0947\u0902\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work",
        sha256: "3102cbfb39bbfa0546edaa4f87750fea2b174f3dba00fdd59473ebb95ec61ddb",
        readOn: "2026-12-24",
        file: "sg/mom-measures.html"
      },
      when: {
        all: [
          {
            setting: {
              work: [
                "heavy",
                "very-heavy"
              ]
            }
          },
          {
            measure: "wbgt_c",
            op: "gte",
            value: 32,
            unit: "C",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 10,
        everyMinutes: 60,
        paid: true,
        mayBeSplit: false,
        mayBeCombined: false,
        existingBreaksCount: true,
        text: {
          en: "10 minutes' rest every hour",
          hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 10 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [],
      support: [
        {
          article: "MOM FAQ, splitting the break",
          quote: {
            lang: "en",
            text: "No, the rest duration should be continuous and not broken into shorter durations."
          },
          translation: {
            en: "No, the rest duration should be continuous and not broken into shorter durations.",
            hi: "\u0928\u0939\u0940\u0902, \u0906\u0930\u093E\u092E \u0932\u0917\u093E\u0924\u093E\u0930 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F, \u0909\u0938\u0947 \u091B\u094B\u091F\u0947 \u091F\u0941\u0915\u0921\u093C\u094B\u0902 \u092E\u0947\u0902 \u0928\u0939\u0940\u0902 \u092C\u093E\u0901\u091F\u0928\u093E \u091A\u093E\u0939\u093F\u090F\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        },
        {
          article: "MOM FAQ, 100 minutes of work then 20 of rest",
          quote: {
            lang: "en",
            text: "No, the hourly rest break should be adhered to."
          },
          translation: {
            en: "No, the hourly rest break should be adhered to.",
            hi: "\u0928\u0939\u0940\u0902, \u0939\u0930 \u0918\u0902\u091F\u0947 \u0915\u0947 \u0906\u0930\u093E\u092E \u0915\u093E \u092A\u093E\u0932\u0928 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        },
        {
          article: "MOM FAQ, a scheduled 15-minute tea break",
          quote: {
            lang: "en",
            text: "No, if workers are already given tea break for a particular hour of work, you do not need to provide additional paid rest break to mitigate heat stress."
          },
          translation: {
            en: "No, if workers are already given tea break for a particular hour of work, you do not need to provide additional paid rest break to mitigate heat stress.",
            hi: "\u0928\u0939\u0940\u0902, \u0905\u0917\u0930 \u0915\u093E\u092E \u0915\u0947 \u0909\u0938 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 \u091A\u093E\u092F \u0915\u093E \u0935\u093F\u0930\u093E\u092E \u092A\u0939\u0932\u0947 \u0938\u0947 \u0926\u093F\u092F\u093E \u091C\u093E \u0930\u0939\u093E \u0939\u0948 \u0924\u094B \u0917\u0930\u094D\u092E\u0940 \u0915\u0947 \u0932\u093F\u090F \u0905\u0932\u0917 \u0938\u0947 \u092D\u0941\u0917\u0924\u093E\u0928 \u0935\u093E\u0932\u093E \u0906\u0930\u093E\u092E \u0926\u0947\u0928\u093E \u091C\u093C\u0930\u0942\u0930\u0940 \u0928\u0939\u0940\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        },
        {
          article: "MOM FAQ, whether the breaks are paid",
          quote: {
            lang: "en",
            text: "Yes, the rest breaks should be considered paid working hours as workers may continue to take direction from employers during this period."
          },
          translation: {
            en: "Yes, the rest breaks should be considered paid working hours as workers may continue to take direction from employers during this period.",
            hi: "\u0939\u093E\u0901, \u0906\u0930\u093E\u092E \u0915\u0947 \u0907\u0928 \u0935\u093F\u0930\u093E\u092E\u094B\u0902 \u0915\u094B \u092D\u0941\u0917\u0924\u093E\u0928 \u0935\u093E\u0932\u093E \u0915\u093E\u092E \u0915\u093E \u0938\u092E\u092F \u092E\u093E\u0928\u093E \u091C\u093E\u090F, \u0915\u094D\u092F\u094B\u0902\u0915\u093F \u0907\u0938 \u0926\u094C\u0930\u093E\u0928 \u092D\u0940 \u0915\u093E\u092E\u0917\u093E\u0930 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u0947 \u0928\u093F\u0930\u094D\u0926\u0947\u0936 \u092E\u0947\u0902 \u0930\u0939 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work",
            sha256: "1e5c3f5efccf421e12b7407da947c2a421112e1b032ad941b5d5570580725bd4",
            readOn: "2026-12-24",
            file: "sg/mom-faq.html"
          }
        }
      ]
    },
    {
      id: "sg-2026-15",
      article: 'MOM, Heat stress measures for outdoor work, WBGT 33 and above (not marked "Requirement")',
      quote: {
        lang: "en",
        text: "Provide hourly rest breaks of a minimum of 15 minutes for heavy physical work activity when WBGT reaches 33\xB0C, with longer rest periods as WBGT increases."
      },
      translation: {
        en: "Provide hourly rest breaks of a minimum of 15 minutes for heavy physical work activity when WBGT reaches 33\xB0C, with longer rest periods as WBGT increases.",
        hi: "WBGT 33 \xB0C \u092A\u0939\u0941\u0901\u091A\u0947 \u0924\u094B \u092D\u093E\u0930\u0940 \u0936\u093E\u0930\u0940\u0930\u093F\u0915 \u0915\u093E\u092E \u0915\u0947 \u0932\u093F\u090F \u0939\u0930 \u0918\u0902\u091F\u0947 \u0915\u092E \u0938\u0947 \u0915\u092E 15 \u092E\u093F\u0928\u091F \u0915\u093E \u0906\u0930\u093E\u092E \u0926\u0947\u0902, \u0914\u0930 WBGT \u092C\u0922\u093C\u0928\u0947 \u092A\u0930 \u0906\u0930\u093E\u092E \u0914\u0930 \u0932\u0902\u092C\u093E \u0915\u0930\u0947\u0902\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work",
        sha256: "3102cbfb39bbfa0546edaa4f87750fea2b174f3dba00fdd59473ebb95ec61ddb",
        readOn: "2026-12-24",
        file: "sg/mom-measures.html"
      },
      when: {
        all: [
          {
            setting: {
              work: [
                "heavy",
                "very-heavy"
              ]
            }
          },
          {
            measure: "wbgt_c",
            op: "gte",
            value: 33,
            unit: "C",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "rest",
        strength: "recommended",
        minutes: 15,
        everyMinutes: 60,
        paid: true,
        mayBeSplit: false,
        mayBeCombined: false,
        existingBreaksCount: true,
        text: {
          en: "15 minutes' rest every hour (recommended)",
          hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 15 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E (\u0938\u0932\u093E\u0939)"
        }
      },
      exceptions: []
    },
    {
      id: "sg-2026-drink",
      article: 'MOM, Heat stress measures for outdoor work, WBGT 31 to less than 33, "Requirement"',
      quote: {
        lang: "en",
        text: "Ensure workers rehydrate at least hourly with a recommended intake of 300ml per hour or more depending on work intensity."
      },
      translation: {
        en: "Ensure workers rehydrate at least hourly with a recommended intake of 300ml per hour or more depending on work intensity.",
        hi: "\u092A\u0915\u094D\u0915\u093E \u0915\u0930\u0947\u0902 \u0915\u093F \u0915\u093E\u092E\u0917\u093E\u0930 \u0915\u092E \u0938\u0947 \u0915\u092E \u0939\u0930 \u0918\u0902\u091F\u0947 \u092A\u093E\u0928\u0940 \u092A\u093F\u090F\u0901; \u0915\u093E\u092E \u0915\u0940 \u092E\u0947\u0939\u0928\u0924 \u0915\u0947 \u0939\u093F\u0938\u093E\u092C \u0938\u0947 \u0939\u0930 \u0918\u0902\u091F\u0947 300 \u092E\u093F\u0932\u0940\u0932\u0940\u091F\u0930 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0915\u0940 \u0938\u0932\u093E\u0939 \u0939\u0948\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work",
        sha256: "3102cbfb39bbfa0546edaa4f87750fea2b174f3dba00fdd59473ebb95ec61ddb",
        readOn: "2026-12-24",
        file: "sg/mom-measures.html"
      },
      when: {
        measure: "wbgt_c",
        op: "gte",
        value: 31,
        unit: "C",
        averaging: "instant"
      },
      duty: {
        kind: "water",
        strength: "required",
        everyMinutes: 60,
        text: {
          en: "water at least every hour",
          hi: "\u0915\u092E \u0938\u0947 \u0915\u092E \u0939\u0930 \u0918\u0902\u091F\u0947 \u092A\u093E\u0928\u0940"
        }
      },
      exceptions: []
    }
  ],
  notes: [
    "The figures are set by the ministry and enforced through the general duty in the Workplace Safety and Health Act. They are not written in the Act itself.",
    "The ministry's four published answers about breaks: a break may not be split; 20 minutes after 100 minutes of work does not do; a tea break in that hour counts; the breaks are paid time.",
    "Required from 1 December 2026 whatever the WBGT: a heat training programme, cool drinking water near work areas, cold water, ice packs or water spray on standby, and suitable clothing."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/sg-2026.json",
    lawyerReviewed: false
  }
};

// data/rules/us-ca-2015.json
var us_ca_2015_default = {
  id: "us-ca-2015",
  law: "us-ca",
  country: "US",
  name: {
    en: "California",
    hi: "\u0915\u0948\u0932\u093F\u092B\u093C\u094B\u0930\u094D\u0928\u093F\u092F\u093E"
  },
  instrument: "Title 8, California Code of Regulations, section 3395",
  authority: "California Division of Occupational Safety and Health",
  kind: "binding",
  inForce: {
    from: "2015-05-01",
    to: null
  },
  scope: {
    en: "All outdoor places of employment. High-heat procedures are for listed industries: agriculture, construction, landscaping, oil and gas, and transport of heavy goods.",
    hi: "\u092C\u093E\u0939\u0930 \u0915\u0947 \u0938\u092D\u0940 \u0915\u093E\u0930\u094D\u092F\u0938\u094D\u0925\u0932\u0964 \u0924\u0947\u091C\u093C \u0917\u0930\u094D\u092E\u0940 \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E\u090F\u0901 \u0938\u0942\u091A\u0940 \u0935\u093E\u0932\u0947 \u0909\u0926\u094D\u092F\u094B\u0917\u094B\u0902 \u0915\u0947 \u0932\u093F\u090F \u0939\u0948\u0902: \u0916\u0947\u0924\u0940, \u0928\u093F\u0930\u094D\u092E\u093E\u0923, \u092C\u093E\u0917\u0935\u093E\u0928\u0940, \u0924\u0947\u0932 \u0914\u0930 \u0917\u0948\u0938, \u0914\u0930 \u092D\u093E\u0930\u0940 \u0938\u093E\u092E\u093E\u0928 \u0915\u0940 \u0922\u0941\u0932\u093E\u0908\u0964"
  },
  covers: {
    where: [
      "outdoor-sun"
    ],
    reason: {
      en: "Section 3395 is for outdoor work. Indoor work has its own section, 3396, which we have not encoded.",
      hi: "\u0927\u093E\u0930\u093E 3395 \u092C\u093E\u0939\u0930 \u0915\u0947 \u0915\u093E\u092E \u0915\u0940 \u0939\u0948\u0964 \u0905\u0902\u0926\u0930 \u0915\u0947 \u0915\u093E\u092E \u0915\u0940 \u0905\u0932\u0917 \u0927\u093E\u0930\u093E 3396 \u0939\u0948, \u091C\u094B \u092F\u0939\u093E\u0901 \u0936\u093E\u092E\u093F\u0932 \u0928\u0939\u0940\u0902\u0964"
    }
  },
  legalMeasure: {
    en: "Dry-bulb air temperature in full sun, with the thermometer's bulb shielded.",
    hi: "\u092A\u0942\u0930\u0940 \u0927\u0942\u092A \u092E\u0947\u0902 \u0939\u0935\u093E \u0915\u093E \u0938\u0942\u0916\u093E \u0924\u093E\u092A\u092E\u093E\u0928, \u0925\u0930\u094D\u092E\u093E\u092E\u0940\u091F\u0930 \u0915\u093E \u092C\u0932\u094D\u092C \u0922\u0915\u093E \u0939\u0941\u0906\u0964"
  },
  clauses: [
    {
      id: "ca-e-6",
      article: "8 CCR 3395(e)(6)",
      quote: {
        lang: "en",
        text: "When temperatures reach 95 degrees or above, the employer shall ensure that the employee takes a minimum ten minute net preventative cool-down rest period every two hours."
      },
      translation: {
        en: "When temperatures reach 95 degrees or above, the employer shall ensure that the employee takes a minimum ten minute net preventative cool-down rest period every two hours.",
        hi: "\u0924\u093E\u092A\u092E\u093E\u0928 95 \u0921\u093F\u0917\u094D\u0930\u0940 \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u092A\u0939\u0941\u0901\u091A\u0947 \u0924\u094B \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u092A\u0915\u094D\u0915\u093E \u0915\u0930\u0947\u0917\u093E \u0915\u093F \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940 \u0939\u0930 \u0926\u094B \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 \u0915\u092E \u0938\u0947 \u0915\u092E \u0926\u0938 \u092E\u093F\u0928\u091F \u0915\u093E \u0920\u0902\u0921\u093E \u0939\u094B\u0928\u0947 \u0915\u093E \u0906\u0930\u093E\u092E \u0932\u0947\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.dir.ca.gov/title8/3395.html",
        sha256: "6d9b3a5fcfd3ec407ff5ce3716804a369834938433cf1007f9080d3057890f59",
        readOn: "2026-12-24",
        file: "us-ca/3395.html"
      },
      when: {
        all: [
          {
            setting: {
              sector: [
                "agriculture"
              ]
            }
          },
          {
            measure: "air_c",
            op: "gte",
            value: 95,
            unit: "F",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 10,
        everyMinutes: 120,
        text: {
          en: "10 minutes' rest every 2 hours (farm work)",
          hi: "\u0939\u0930 2 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 10 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E (\u0916\u0947\u0924\u0940)"
        }
      },
      exceptions: []
    },
    {
      id: "ca-e",
      article: "8 CCR 3395(e)",
      quote: {
        lang: "en",
        text: "The employer shall implement high-heat procedures when the temperature equals or exceeds 95 degrees Fahrenheit."
      },
      translation: {
        en: "The employer shall implement high-heat procedures when the temperature equals or exceeds 95 degrees Fahrenheit.",
        hi: "\u0924\u093E\u092A\u092E\u093E\u0928 95 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u0915\u0947 \u092C\u0930\u093E\u092C\u0930 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B \u0924\u094B \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0924\u0947\u091C\u093C \u0917\u0930\u094D\u092E\u0940 \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E\u090F\u0901 \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0917\u093E\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.dir.ca.gov/title8/3395.html",
        sha256: "6d9b3a5fcfd3ec407ff5ce3716804a369834938433cf1007f9080d3057890f59",
        readOn: "2026-12-24",
        file: "us-ca/3395.html"
      },
      when: {
        all: [
          {
            setting: {
              sector: [
                "construction",
                "agriculture"
              ],
              sectorUnclear: [
                "other"
              ]
            }
          },
          {
            measure: "air_c",
            op: "gte",
            value: 95,
            unit: "F",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "procedure",
        strength: "required",
        text: {
          en: "high-heat procedures: watch workers, brief them before the shift, keep contact",
          hi: "\u0924\u0947\u091C\u093C \u0917\u0930\u094D\u092E\u0940 \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E\u090F\u0901: \u0915\u093E\u092E\u0917\u093E\u0930\u094B\u0902 \u092A\u0930 \u0928\u091C\u093C\u0930, \u092A\u093E\u0932\u0940 \u0938\u0947 \u092A\u0939\u0932\u0947 \u092C\u0948\u0920\u0915, \u0938\u0902\u092A\u0930\u094D\u0915"
        }
      },
      exceptions: [
        {
          en: "Industries not listed in subsection (a)(2).",
          hi: "\u0935\u0947 \u0909\u0926\u094D\u092F\u094B\u0917 \u091C\u094B \u0909\u092A\u0927\u093E\u0930\u093E (a)(2) \u0915\u0940 \u0938\u0942\u091A\u0940 \u092E\u0947\u0902 \u0928\u0939\u0940\u0902 \u0939\u0948\u0902\u0964"
        }
      ],
      support: [
        {
          article: "8 CCR 3395(a)(1), exception",
          quote: {
            lang: "en",
            text: "If an industry is not listed in subsection (a)(2), employers in that industry are not required to comply with subsection (e), High-heat procedures."
          },
          translation: {
            en: "If an industry is not listed in subsection (a)(2), employers in that industry are not required to comply with subsection (e), High-heat procedures.",
            hi: "\u0915\u094B\u0908 \u0909\u0926\u094D\u092F\u094B\u0917 \u0909\u092A\u0927\u093E\u0930\u093E (a)(2) \u0915\u0940 \u0938\u0942\u091A\u0940 \u092E\u0947\u0902 \u0928 \u0939\u094B \u0924\u094B \u0909\u0938 \u0909\u0926\u094D\u092F\u094B\u0917 \u0915\u0947 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E\u0913\u0902 \u0915\u0947 \u0932\u093F\u090F \u0909\u092A\u0927\u093E\u0930\u093E (e), \u092F\u093E\u0928\u0940 \u0924\u0947\u091C\u093C \u0917\u0930\u094D\u092E\u0940 \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E\u090F\u0901, \u091C\u093C\u0930\u0942\u0930\u0940 \u0928\u0939\u0940\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://www.dir.ca.gov/title8/3395.html",
            sha256: "6d9b3a5fcfd3ec407ff5ce3716804a369834938433cf1007f9080d3057890f59",
            readOn: "2026-12-24",
            file: "us-ca/3395.html"
          }
        }
      ]
    },
    {
      id: "ca-d-1",
      article: "8 CCR 3395(d)(1)",
      quote: {
        lang: "en",
        text: "Shade shall be present when the temperature exceeds 80 degrees Fahrenheit."
      },
      translation: {
        en: "Shade shall be present when the temperature exceeds 80 degrees Fahrenheit.",
        hi: "\u0924\u093E\u092A\u092E\u093E\u0928 80 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B \u0924\u094B \u091B\u093E\u092F\u093E \u092E\u094C\u091C\u0942\u0926 \u0939\u094B\u0928\u0940 \u091A\u093E\u0939\u093F\u090F\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://www.dir.ca.gov/title8/3395.html",
        sha256: "6d9b3a5fcfd3ec407ff5ce3716804a369834938433cf1007f9080d3057890f59",
        readOn: "2026-12-24",
        file: "us-ca/3395.html"
      },
      when: {
        measure: "air_c",
        op: "gt",
        value: 80,
        unit: "F",
        averaging: "instant"
      },
      duty: {
        kind: "shade",
        strength: "required",
        text: {
          en: "shade must be present",
          hi: "\u091B\u093E\u092F\u093E \u092E\u094C\u091C\u0942\u0926 \u0939\u094B\u0928\u0940 \u091A\u093E\u0939\u093F\u090F"
        }
      },
      exceptions: [
        {
          en: "Other ways of giving shade where a structure is infeasible, and other cooling as effective as shade outside agriculture.",
          hi: "\u091C\u0939\u093E\u0901 \u0922\u093E\u0901\u091A\u093E \u0938\u0902\u092D\u0935 \u0928 \u0939\u094B \u0935\u0939\u093E\u0901 \u091B\u093E\u092F\u093E \u0915\u0947 \u0926\u0942\u0938\u0930\u0947 \u0924\u0930\u0940\u0915\u0947; \u0916\u0947\u0924\u0940 \u0915\u0947 \u092C\u093E\u0939\u0930 \u091B\u093E\u092F\u093E \u091C\u093F\u0924\u0928\u0940 \u0905\u0938\u0930\u0926\u093E\u0930 \u0926\u0942\u0938\u0930\u0940 \u0920\u0902\u0921\u0915\u0964"
        }
      ]
    }
  ],
  notes: [
    "Shade 'exceeds 80' and high heat 'equals or exceeds 95' use different comparisons.",
    "Whatever the temperature: water, and a cool-down rest of at least 5 minutes when a worker needs it.",
    "The page read does not print when this version began. 1 May 2015 is taken from an independent rule set (blackglobe) and only matters for days before 2015."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/us-ca-2015.json",
    lawyerReviewed: false
  }
};

// data/rules/us-or-2022.json
var us_or_2022_default = {
  id: "us-or-2022",
  law: "us-or",
  country: "US",
  name: {
    en: "Oregon",
    hi: "\u0913\u0930\u0947\u0917\u0928"
  },
  instrument: "Oregon Administrative Rules 437-002-0156, Heat Illness Prevention",
  authority: "Oregon Occupational Safety and Health Division",
  kind: "binding",
  inForce: {
    from: "2022-06-15",
    to: null
  },
  scope: {
    en: "Work indoors or outdoors where the heat index reaches 80 \xB0F. Farm work has its own division of the rules.",
    hi: "\u0905\u0902\u0926\u0930 \u092F\u093E \u092C\u093E\u0939\u0930 \u0915\u093E \u0935\u0939 \u0915\u093E\u092E \u091C\u0939\u093E\u0901 \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 80 \xB0F \u0924\u0915 \u092A\u0939\u0941\u0901\u091A\u0947\u0964 \u0916\u0947\u0924\u0940 \u0915\u0947 \u0932\u093F\u090F \u0928\u093F\u092F\u092E\u094B\u0902 \u0915\u093E \u0905\u0932\u0917 \u092D\u093E\u0917 \u0939\u0948\u0964"
  },
  covers: {
    sector: [
      "construction",
      "other"
    ],
    reason: {
      en: "Farm work has its own rule in Oregon, which we have not encoded.",
      hi: "\u0913\u0930\u0947\u0917\u0928 \u092E\u0947\u0902 \u0916\u0947\u0924\u0940 \u0915\u093E \u0905\u092A\u0928\u093E \u0928\u093F\u092F\u092E \u0939\u0948, \u091C\u094B \u092F\u0939\u093E\u0901 \u0936\u093E\u092E\u093F\u0932 \u0928\u0939\u0940\u0902\u0964"
    }
  },
  legalMeasure: {
    en: "Heat index in the work area, from temperature and humidity.",
    hi: "\u0915\u093E\u092E \u0915\u0940 \u091C\u0917\u0939 \u0915\u093E \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938, \u0924\u093E\u092A\u092E\u093E\u0928 \u0914\u0930 \u0928\u092E\u0940 \u0938\u0947\u0964"
  },
  clauses: [
    {
      id: "or-t1-100",
      article: "OAR 437-002-0156(5)(e)(A), Table 1, page J-97",
      quote: {
        lang: "en",
        text: "100 or greater 15 minutes every hour"
      },
      translation: {
        en: "100 or greater 15 minutes every hour",
        hi: "100 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E: \u0939\u0930 \u0918\u0902\u091F\u0947 15 \u092E\u093F\u0928\u091F",
        status: "machine-drafted"
      },
      source: {
        url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
        sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
        readOn: "2026-12-24",
        file: "us-or/div2J.pdf"
      },
      when: {
        measure: "heat_index_f",
        op: "gte",
        value: 100,
        unit: "F",
        averaging: "instant"
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 15,
        everyMinutes: 60,
        existingBreaksCount: true,
        text: {
          en: "15 minutes' rest every hour",
          hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 15 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [
        {
          en: "Exposure of 15 minutes or less in an hour, heat made by the work process, and emergency operations.",
          hi: "\u090F\u0915 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 15 \u092E\u093F\u0928\u091F \u092F\u093E \u0909\u0938\u0938\u0947 \u0915\u092E \u0938\u093E\u092E\u0928\u093E, \u0915\u093E\u092E \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E \u0938\u0947 \u0928\u093F\u0915\u0932\u0940 \u0917\u0930\u094D\u092E\u0940, \u0914\u0930 \u0906\u092A\u093E\u0924 \u0915\u093E\u092E\u0964"
        },
        {
          en: "Controls that keep exposure below a heat index of 90 \xB0F.",
          hi: "\u0910\u0938\u0947 \u0909\u092A\u093E\u092F \u091C\u094B \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u0915\u093E \u0938\u093E\u092E\u0928\u093E 90 \xB0F \u0938\u0947 \u0928\u0940\u091A\u0947 \u0930\u0916\u0947\u0902\u0964"
        }
      ],
      option: "Table 1",
      support: [
        {
          article: "OAR 437-002-0156(5)(e), page J-97",
          quote: {
            lang: "en",
            text: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below."
          },
          translation: {
            en: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below.",
            hi: "90 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u091D\u0947\u0932\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u093F\u092F\u094B\u0902 \u0915\u0940 \u0930\u0915\u094D\u0937\u093E \u0915\u0947 \u0932\u093F\u090F \u0906\u0930\u093E\u092E \u0915\u093E \u0932\u093F\u0916\u093F\u0924 \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E \u092C\u0928\u093E\u090F\u0901 \u0914\u0930 \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u094B \u0924\u0940\u0928 \u0935\u093F\u0915\u0932\u094D\u092A\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u0915\u0947\u0935\u0932 \u090F\u0915 \u091A\u0941\u0928\u0928\u093E \u0939\u0948: \u0928\u0940\u091A\u0947 \u092C\u0924\u093E\u090F (A), (B) \u092F\u093E (C)\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
            sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
            readOn: "2026-12-24",
            file: "us-or/div2J.pdf"
          }
        }
      ]
    },
    {
      id: "or-t1-90",
      article: "OAR 437-002-0156(5)(e)(A), Table 1, page J-97",
      quote: {
        lang: "en",
        text: "90 or greater 10 minutes every two hours"
      },
      translation: {
        en: "90 or greater 10 minutes every two hours",
        hi: "90 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E: \u0939\u0930 \u0926\u094B \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 10 \u092E\u093F\u0928\u091F",
        status: "machine-drafted"
      },
      source: {
        url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
        sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
        readOn: "2026-12-24",
        file: "us-or/div2J.pdf"
      },
      when: {
        measure: "heat_index_f",
        op: "gte",
        value: 90,
        unit: "F",
        averaging: "instant"
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 10,
        everyMinutes: 120,
        existingBreaksCount: true,
        text: {
          en: "10 minutes' rest every 2 hours",
          hi: "\u0939\u0930 2 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 10 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [
        {
          en: "Exposure of 15 minutes or less in an hour, heat made by the work process, and emergency operations.",
          hi: "\u090F\u0915 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 15 \u092E\u093F\u0928\u091F \u092F\u093E \u0909\u0938\u0938\u0947 \u0915\u092E \u0938\u093E\u092E\u0928\u093E, \u0915\u093E\u092E \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E \u0938\u0947 \u0928\u093F\u0915\u0932\u0940 \u0917\u0930\u094D\u092E\u0940, \u0914\u0930 \u0906\u092A\u093E\u0924 \u0915\u093E\u092E\u0964"
        },
        {
          en: "Controls that keep exposure below a heat index of 90 \xB0F.",
          hi: "\u0910\u0938\u0947 \u0909\u092A\u093E\u092F \u091C\u094B \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u0915\u093E \u0938\u093E\u092E\u0928\u093E 90 \xB0F \u0938\u0947 \u0928\u0940\u091A\u0947 \u0930\u0916\u0947\u0902\u0964"
        }
      ],
      option: "Table 1",
      support: [
        {
          article: "OAR 437-002-0156(5)(e), page J-97",
          quote: {
            lang: "en",
            text: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below."
          },
          translation: {
            en: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below.",
            hi: "90 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u091D\u0947\u0932\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u093F\u092F\u094B\u0902 \u0915\u0940 \u0930\u0915\u094D\u0937\u093E \u0915\u0947 \u0932\u093F\u090F \u0906\u0930\u093E\u092E \u0915\u093E \u0932\u093F\u0916\u093F\u0924 \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E \u092C\u0928\u093E\u090F\u0901 \u0914\u0930 \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u094B \u0924\u0940\u0928 \u0935\u093F\u0915\u0932\u094D\u092A\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u0915\u0947\u0935\u0932 \u090F\u0915 \u091A\u0941\u0928\u0928\u093E \u0939\u0948: \u0928\u0940\u091A\u0947 \u092C\u0924\u093E\u090F (A), (B) \u092F\u093E (C)\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
            sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
            readOn: "2026-12-24",
            file: "us-or/div2J.pdf"
          }
        }
      ]
    },
    {
      id: "or-t2-105",
      article: "OAR 437-002-0156(5)(e)(C), Table 2, page J-98",
      quote: {
        lang: "en",
        text: "105 or greater 40 minutes every hour"
      },
      translation: {
        en: "105 or greater 40 minutes every hour",
        hi: "105 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E: \u0939\u0930 \u0918\u0902\u091F\u0947 40 \u092E\u093F\u0928\u091F",
        status: "machine-drafted"
      },
      source: {
        url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
        sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
        readOn: "2026-12-24",
        file: "us-or/div2J.pdf"
      },
      when: {
        measure: "heat_index_f",
        op: "gte",
        value: 105,
        unit: "F",
        averaging: "instant"
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 40,
        everyMinutes: 60,
        existingBreaksCount: true,
        text: {
          en: "40 minutes' rest every hour",
          hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 40 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [
        {
          en: "Exposure of 15 minutes or less in an hour, heat made by the work process, and emergency operations.",
          hi: "\u090F\u0915 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 15 \u092E\u093F\u0928\u091F \u092F\u093E \u0909\u0938\u0938\u0947 \u0915\u092E \u0938\u093E\u092E\u0928\u093E, \u0915\u093E\u092E \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E \u0938\u0947 \u0928\u093F\u0915\u0932\u0940 \u0917\u0930\u094D\u092E\u0940, \u0914\u0930 \u0906\u092A\u093E\u0924 \u0915\u093E\u092E\u0964"
        },
        {
          en: "Controls that keep exposure below a heat index of 90 \xB0F.",
          hi: "\u0910\u0938\u0947 \u0909\u092A\u093E\u092F \u091C\u094B \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u0915\u093E \u0938\u093E\u092E\u0928\u093E 90 \xB0F \u0938\u0947 \u0928\u0940\u091A\u0947 \u0930\u0916\u0947\u0902\u0964"
        }
      ],
      option: "Table 2",
      support: [
        {
          article: "OAR 437-002-0156(5)(e), page J-97",
          quote: {
            lang: "en",
            text: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below."
          },
          translation: {
            en: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below.",
            hi: "90 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u091D\u0947\u0932\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u093F\u092F\u094B\u0902 \u0915\u0940 \u0930\u0915\u094D\u0937\u093E \u0915\u0947 \u0932\u093F\u090F \u0906\u0930\u093E\u092E \u0915\u093E \u0932\u093F\u0916\u093F\u0924 \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E \u092C\u0928\u093E\u090F\u0901 \u0914\u0930 \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u094B \u0924\u0940\u0928 \u0935\u093F\u0915\u0932\u094D\u092A\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u0915\u0947\u0935\u0932 \u090F\u0915 \u091A\u0941\u0928\u0928\u093E \u0939\u0948: \u0928\u0940\u091A\u0947 \u092C\u0924\u093E\u090F (A), (B) \u092F\u093E (C)\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
            sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
            readOn: "2026-12-24",
            file: "us-or/div2J.pdf"
          }
        }
      ]
    },
    {
      id: "or-t2-100",
      article: "OAR 437-002-0156(5)(e)(C), Table 2, page J-98",
      quote: {
        lang: "en",
        text: "100 or greater 30 minutes every hour"
      },
      translation: {
        en: "100 or greater 30 minutes every hour",
        hi: "100 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E: \u0939\u0930 \u0918\u0902\u091F\u0947 30 \u092E\u093F\u0928\u091F",
        status: "machine-drafted"
      },
      source: {
        url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
        sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
        readOn: "2026-12-24",
        file: "us-or/div2J.pdf"
      },
      when: {
        measure: "heat_index_f",
        op: "gte",
        value: 100,
        unit: "F",
        averaging: "instant"
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 30,
        everyMinutes: 60,
        existingBreaksCount: true,
        text: {
          en: "30 minutes' rest every hour",
          hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 30 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [
        {
          en: "Exposure of 15 minutes or less in an hour, heat made by the work process, and emergency operations.",
          hi: "\u090F\u0915 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 15 \u092E\u093F\u0928\u091F \u092F\u093E \u0909\u0938\u0938\u0947 \u0915\u092E \u0938\u093E\u092E\u0928\u093E, \u0915\u093E\u092E \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E \u0938\u0947 \u0928\u093F\u0915\u0932\u0940 \u0917\u0930\u094D\u092E\u0940, \u0914\u0930 \u0906\u092A\u093E\u0924 \u0915\u093E\u092E\u0964"
        },
        {
          en: "Controls that keep exposure below a heat index of 90 \xB0F.",
          hi: "\u0910\u0938\u0947 \u0909\u092A\u093E\u092F \u091C\u094B \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u0915\u093E \u0938\u093E\u092E\u0928\u093E 90 \xB0F \u0938\u0947 \u0928\u0940\u091A\u0947 \u0930\u0916\u0947\u0902\u0964"
        }
      ],
      option: "Table 2",
      support: [
        {
          article: "OAR 437-002-0156(5)(e), page J-97",
          quote: {
            lang: "en",
            text: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below."
          },
          translation: {
            en: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below.",
            hi: "90 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u091D\u0947\u0932\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u093F\u092F\u094B\u0902 \u0915\u0940 \u0930\u0915\u094D\u0937\u093E \u0915\u0947 \u0932\u093F\u090F \u0906\u0930\u093E\u092E \u0915\u093E \u0932\u093F\u0916\u093F\u0924 \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E \u092C\u0928\u093E\u090F\u0901 \u0914\u0930 \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u094B \u0924\u0940\u0928 \u0935\u093F\u0915\u0932\u094D\u092A\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u0915\u0947\u0935\u0932 \u090F\u0915 \u091A\u0941\u0928\u0928\u093E \u0939\u0948: \u0928\u0940\u091A\u0947 \u092C\u0924\u093E\u090F (A), (B) \u092F\u093E (C)\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
            sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
            readOn: "2026-12-24",
            file: "us-or/div2J.pdf"
          }
        }
      ]
    },
    {
      id: "or-t2-95",
      article: "OAR 437-002-0156(5)(e)(C), Table 2, page J-98",
      quote: {
        lang: "en",
        text: "95 or greater 20 minutes every hour"
      },
      translation: {
        en: "95 or greater 20 minutes every hour",
        hi: "95 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E: \u0939\u0930 \u0918\u0902\u091F\u0947 20 \u092E\u093F\u0928\u091F",
        status: "machine-drafted"
      },
      source: {
        url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
        sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
        readOn: "2026-12-24",
        file: "us-or/div2J.pdf"
      },
      when: {
        measure: "heat_index_f",
        op: "gte",
        value: 95,
        unit: "F",
        averaging: "instant"
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 20,
        everyMinutes: 60,
        existingBreaksCount: true,
        text: {
          en: "20 minutes' rest every hour",
          hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 20 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [
        {
          en: "Exposure of 15 minutes or less in an hour, heat made by the work process, and emergency operations.",
          hi: "\u090F\u0915 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 15 \u092E\u093F\u0928\u091F \u092F\u093E \u0909\u0938\u0938\u0947 \u0915\u092E \u0938\u093E\u092E\u0928\u093E, \u0915\u093E\u092E \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E \u0938\u0947 \u0928\u093F\u0915\u0932\u0940 \u0917\u0930\u094D\u092E\u0940, \u0914\u0930 \u0906\u092A\u093E\u0924 \u0915\u093E\u092E\u0964"
        },
        {
          en: "Controls that keep exposure below a heat index of 90 \xB0F.",
          hi: "\u0910\u0938\u0947 \u0909\u092A\u093E\u092F \u091C\u094B \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u0915\u093E \u0938\u093E\u092E\u0928\u093E 90 \xB0F \u0938\u0947 \u0928\u0940\u091A\u0947 \u0930\u0916\u0947\u0902\u0964"
        }
      ],
      option: "Table 2",
      support: [
        {
          article: "OAR 437-002-0156(5)(e), page J-97",
          quote: {
            lang: "en",
            text: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below."
          },
          translation: {
            en: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below.",
            hi: "90 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u091D\u0947\u0932\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u093F\u092F\u094B\u0902 \u0915\u0940 \u0930\u0915\u094D\u0937\u093E \u0915\u0947 \u0932\u093F\u090F \u0906\u0930\u093E\u092E \u0915\u093E \u0932\u093F\u0916\u093F\u0924 \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E \u092C\u0928\u093E\u090F\u0901 \u0914\u0930 \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u094B \u0924\u0940\u0928 \u0935\u093F\u0915\u0932\u094D\u092A\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u0915\u0947\u0935\u0932 \u090F\u0915 \u091A\u0941\u0928\u0928\u093E \u0939\u0948: \u0928\u0940\u091A\u0947 \u092C\u0924\u093E\u090F (A), (B) \u092F\u093E (C)\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
            sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
            readOn: "2026-12-24",
            file: "us-or/div2J.pdf"
          }
        }
      ]
    },
    {
      id: "or-t2-90",
      article: "OAR 437-002-0156(5)(e)(C), Table 2, page J-98",
      quote: {
        lang: "en",
        text: "90 or greater 10 minutes every two hours"
      },
      translation: {
        en: "90 or greater 10 minutes every two hours",
        hi: "90 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E: \u0939\u0930 \u0926\u094B \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 10 \u092E\u093F\u0928\u091F",
        status: "machine-drafted"
      },
      source: {
        url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
        sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
        readOn: "2026-12-24",
        file: "us-or/div2J.pdf"
      },
      when: {
        measure: "heat_index_f",
        op: "gte",
        value: 90,
        unit: "F",
        averaging: "instant"
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 10,
        everyMinutes: 120,
        existingBreaksCount: true,
        text: {
          en: "10 minutes' rest every 2 hours",
          hi: "\u0939\u0930 2 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 10 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [
        {
          en: "Exposure of 15 minutes or less in an hour, heat made by the work process, and emergency operations.",
          hi: "\u090F\u0915 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 15 \u092E\u093F\u0928\u091F \u092F\u093E \u0909\u0938\u0938\u0947 \u0915\u092E \u0938\u093E\u092E\u0928\u093E, \u0915\u093E\u092E \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E \u0938\u0947 \u0928\u093F\u0915\u0932\u0940 \u0917\u0930\u094D\u092E\u0940, \u0914\u0930 \u0906\u092A\u093E\u0924 \u0915\u093E\u092E\u0964"
        },
        {
          en: "Controls that keep exposure below a heat index of 90 \xB0F.",
          hi: "\u0910\u0938\u0947 \u0909\u092A\u093E\u092F \u091C\u094B \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u0915\u093E \u0938\u093E\u092E\u0928\u093E 90 \xB0F \u0938\u0947 \u0928\u0940\u091A\u0947 \u0930\u0916\u0947\u0902\u0964"
        }
      ],
      option: "Table 2",
      support: [
        {
          article: "OAR 437-002-0156(5)(e), page J-97",
          quote: {
            lang: "en",
            text: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below."
          },
          translation: {
            en: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below.",
            hi: "90 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u091D\u0947\u0932\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u093F\u092F\u094B\u0902 \u0915\u0940 \u0930\u0915\u094D\u0937\u093E \u0915\u0947 \u0932\u093F\u090F \u0906\u0930\u093E\u092E \u0915\u093E \u0932\u093F\u0916\u093F\u0924 \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E \u092C\u0928\u093E\u090F\u0901 \u0914\u0930 \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u094B \u0924\u0940\u0928 \u0935\u093F\u0915\u0932\u094D\u092A\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u0915\u0947\u0935\u0932 \u090F\u0915 \u091A\u0941\u0928\u0928\u093E \u0939\u0948: \u0928\u0940\u091A\u0947 \u092C\u0924\u093E\u090F (A), (B) \u092F\u093E (C)\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
            sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
            readOn: "2026-12-24",
            file: "us-or/div2J.pdf"
          }
        }
      ]
    },
    {
      id: "or-b",
      article: "OAR 437-002-0156(5)(e)(B), page J-98",
      quote: {
        lang: "en",
        text: "Implement a written heat illness prevention rest break schedule using the information found in section 3 of Appendix A: Mandatory Information for Heat Illness Prevention based on NIOSH recommendations."
      },
      translation: {
        en: "Implement a written heat illness prevention rest break schedule using the information found in section 3 of Appendix A: Mandatory Information for Heat Illness Prevention based on NIOSH recommendations.",
        hi: "\u092A\u0930\u093F\u0936\u093F\u0937\u094D\u091F A \u0915\u0940 \u0927\u093E\u0930\u093E 3 \u0915\u0940 \u091C\u093E\u0928\u0915\u093E\u0930\u0940 \u0915\u0947 \u0906\u0927\u093E\u0930 \u092A\u0930, \u091C\u094B NIOSH \u0915\u0940 \u0938\u093F\u092B\u093C\u093E\u0930\u093F\u0936\u094B\u0902 \u0938\u0947 \u0932\u0940 \u0917\u0908 \u0939\u0948, \u0906\u0930\u093E\u092E \u0915\u093E \u0932\u093F\u0916\u093F\u0924 \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
        sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
        readOn: "2026-12-24",
        file: "us-or/div2J.pdf"
      },
      when: null,
      duty: {
        kind: "rest",
        strength: "required",
        text: {
          en: "rest by the NIOSH schedule in Appendix A",
          hi: "\u092A\u0930\u093F\u0936\u093F\u0937\u094D\u091F A \u0915\u0947 NIOSH \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E \u0938\u0947 \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [],
      option: "NIOSH schedule",
      support: [
        {
          article: "OAR 437-002-0156(5)(e), page J-97",
          quote: {
            lang: "en",
            text: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below."
          },
          translation: {
            en: "Develop and implement a written heat illness prevention rest break schedule that protects employees exposed to a heat index equal to or greater than 90 degrees Fahrenheit. Employers must choose and implement only one of the three options; choose either (A), (B), or (C) as described below.",
            hi: "90 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u091D\u0947\u0932\u0928\u0947 \u0935\u093E\u0932\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u093F\u092F\u094B\u0902 \u0915\u0940 \u0930\u0915\u094D\u0937\u093E \u0915\u0947 \u0932\u093F\u090F \u0906\u0930\u093E\u092E \u0915\u093E \u0932\u093F\u0916\u093F\u0924 \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E \u092C\u0928\u093E\u090F\u0901 \u0914\u0930 \u0932\u093E\u0917\u0942 \u0915\u0930\u0947\u0902\u0964 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u094B \u0924\u0940\u0928 \u0935\u093F\u0915\u0932\u094D\u092A\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u0915\u0947\u0935\u0932 \u090F\u0915 \u091A\u0941\u0928\u0928\u093E \u0939\u0948: \u0928\u0940\u091A\u0947 \u092C\u0924\u093E\u090F (A), (B) \u092F\u093E (C)\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
            sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
            readOn: "2026-12-24",
            file: "us-or/div2J.pdf"
          }
        }
      ]
    },
    {
      id: "or-3",
      article: "OAR 437-002-0156(3), page J-94",
      quote: {
        lang: "en",
        text: "Establish and maintain one or more shade areas that are immediately and readily available to exposed employees that are outdoors when the heat index in the work area equals or exceeds 80 degrees Fahrenheit."
      },
      translation: {
        en: "Establish and maintain one or more shade areas that are immediately and readily available to exposed employees that are outdoors when the heat index in the work area equals or exceeds 80 degrees Fahrenheit.",
        hi: "\u0915\u093E\u092E \u0915\u0940 \u091C\u0917\u0939 \u092A\u0930 \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 80 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u0915\u0947 \u092C\u0930\u093E\u092C\u0930 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B \u0924\u094B \u092C\u093E\u0939\u0930 \u0915\u093E\u092E \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u094B\u0902 \u0915\u0947 \u0932\u093F\u090F \u090F\u0915 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u091B\u093E\u092F\u093E\u0926\u093E\u0930 \u091C\u0917\u0939\u0947\u0902 \u0924\u0941\u0930\u0902\u0924 \u092E\u093F\u0932\u0928\u0947 \u0932\u093E\u092F\u0915 \u0930\u0916\u0947\u0902\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
        sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
        readOn: "2026-12-24",
        file: "us-or/div2J.pdf"
      },
      when: {
        all: [
          {
            setting: {
              where: [
                "outdoor-sun"
              ]
            }
          },
          {
            any: [
              {
                setting: {
                  work: [
                    "moderate",
                    "heavy",
                    "very-heavy"
                  ]
                }
              },
              {
                measure: "heat_index_f",
                op: "gte",
                value: 90,
                unit: "F",
                averaging: "instant"
              }
            ]
          },
          {
            measure: "heat_index_f",
            op: "gte",
            value: 80,
            unit: "F",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "shade",
        strength: "required",
        text: {
          en: "shade must be ready to use",
          hi: "\u091B\u093E\u092F\u093E \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 \u0915\u0947 \u0932\u093F\u090F \u0924\u0948\u092F\u093E\u0930 \u0939\u094B\u0928\u0940 \u091A\u093E\u0939\u093F\u090F"
        }
      },
      exceptions: [
        {
          en: "Exposure of 15 minutes or less in an hour, heat made by the work process, and emergency operations.",
          hi: "\u090F\u0915 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 15 \u092E\u093F\u0928\u091F \u092F\u093E \u0909\u0938\u0938\u0947 \u0915\u092E \u0938\u093E\u092E\u0928\u093E, \u0915\u093E\u092E \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E \u0938\u0947 \u0928\u093F\u0915\u0932\u0940 \u0917\u0930\u094D\u092E\u0940, \u0914\u0930 \u0906\u092A\u093E\u0924 \u0915\u093E\u092E\u0964"
        }
      ],
      support: [
        {
          article: "OAR 437-002-0156(1), page J-93",
          quote: {
            lang: "en",
            text: "This standard applies whenever an employee performs work activities, whether in indoor or outdoor environments, where the heat index (apparent temperature) equals or exceeds 80 degrees Fahrenheit."
          },
          translation: {
            en: "This standard applies whenever an employee performs work activities, whether in indoor or outdoor environments, where the heat index (apparent temperature) equals or exceeds 80 degrees Fahrenheit.",
            hi: "\u092F\u0939 \u092E\u093E\u0928\u0915 \u0924\u092C \u0932\u093E\u0917\u0942 \u0939\u0948 \u091C\u092C \u0915\u094B\u0908 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940 \u0905\u0902\u0926\u0930 \u092F\u093E \u092C\u093E\u0939\u0930 \u0910\u0938\u0940 \u091C\u0917\u0939 \u0915\u093E\u092E \u0915\u0930\u0947 \u091C\u0939\u093E\u0901 \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 (\u092E\u0939\u0938\u0942\u0938 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u093E \u0924\u093E\u092A\u092E\u093E\u0928) 80 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u0915\u0947 \u092C\u0930\u093E\u092C\u0930 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
            sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
            readOn: "2026-12-24",
            file: "us-or/div2J.pdf"
          }
        },
        {
          article: "OAR 437-002-0156(1)(b)(A), page J-93",
          quote: {
            lang: "en",
            text: "are exempt from the requirements of sections (3) through (10) only when the heat index is less than 90 degrees Fahrenheit."
          },
          translation: {
            en: "are exempt from the requirements of sections (3) through (10) only when the heat index is less than 90 degrees Fahrenheit.",
            hi: "\u0927\u093E\u0930\u093E (3) \u0938\u0947 (10) \u0915\u0940 \u0936\u0930\u094D\u0924\u094B\u0902 \u0938\u0947 \u091B\u0942\u091F \u0924\u092D\u0940 \u0939\u0948 \u091C\u092C \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 90 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u0938\u0947 \u0915\u092E \u0939\u094B\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
            sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
            readOn: "2026-12-24",
            file: "us-or/div2J.pdf"
          }
        }
      ]
    },
    {
      id: "or-4",
      article: "OAR 437-002-0156(4), page J-95",
      quote: {
        lang: "en",
        text: "Ensure that a sufficient supply of drinking water is immediately and readily available to exposed employees at all times, at no cost, when the heat index in the work area equals or exceeds 80 degrees Fahrenheit."
      },
      translation: {
        en: "Ensure that a sufficient supply of drinking water is immediately and readily available to exposed employees at all times, at no cost, when the heat index in the work area equals or exceeds 80 degrees Fahrenheit.",
        hi: "\u0915\u093E\u092E \u0915\u0940 \u091C\u0917\u0939 \u092A\u0930 \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 80 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u0915\u0947 \u092C\u0930\u093E\u092C\u0930 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B \u0924\u094B \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u093F\u092F\u094B\u0902 \u0915\u094B \u0939\u0930 \u0938\u092E\u092F, \u092C\u093F\u0928\u093E \u092A\u0948\u0938\u0947 \u0932\u093F\u090F, \u092A\u0940\u0928\u0947 \u0915\u093E \u092A\u0930\u094D\u092F\u093E\u092A\u094D\u0924 \u092A\u093E\u0928\u0940 \u0924\u0941\u0930\u0902\u0924 \u092E\u093F\u0932\u0928\u093E \u091A\u093E\u0939\u093F\u090F\u0964",
        status: "machine-drafted"
      },
      source: {
        url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
        sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
        readOn: "2026-12-24",
        file: "us-or/div2J.pdf"
      },
      when: {
        all: [
          {
            any: [
              {
                setting: {
                  work: [
                    "moderate",
                    "heavy",
                    "very-heavy"
                  ]
                }
              },
              {
                measure: "heat_index_f",
                op: "gte",
                value: 90,
                unit: "F",
                averaging: "instant"
              }
            ]
          },
          {
            measure: "heat_index_f",
            op: "gte",
            value: 80,
            unit: "F",
            averaging: "instant"
          }
        ]
      },
      duty: {
        kind: "water",
        strength: "required",
        text: {
          en: "enough cool drinking water, free of charge",
          hi: "\u092A\u0930\u094D\u092F\u093E\u092A\u094D\u0924 \u0920\u0902\u0921\u093E \u092A\u0940\u0928\u0947 \u0915\u093E \u092A\u093E\u0928\u0940, \u092C\u093F\u0928\u093E \u092A\u0948\u0938\u0947 \u0932\u093F\u090F"
        }
      },
      exceptions: [
        {
          en: "Exposure of 15 minutes or less in an hour, heat made by the work process, and emergency operations.",
          hi: "\u090F\u0915 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 15 \u092E\u093F\u0928\u091F \u092F\u093E \u0909\u0938\u0938\u0947 \u0915\u092E \u0938\u093E\u092E\u0928\u093E, \u0915\u093E\u092E \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E \u0938\u0947 \u0928\u093F\u0915\u0932\u0940 \u0917\u0930\u094D\u092E\u0940, \u0914\u0930 \u0906\u092A\u093E\u0924 \u0915\u093E\u092E\u0964"
        }
      ],
      support: [
        {
          article: "OAR 437-002-0156(1), page J-93",
          quote: {
            lang: "en",
            text: "This standard applies whenever an employee performs work activities, whether in indoor or outdoor environments, where the heat index (apparent temperature) equals or exceeds 80 degrees Fahrenheit."
          },
          translation: {
            en: "This standard applies whenever an employee performs work activities, whether in indoor or outdoor environments, where the heat index (apparent temperature) equals or exceeds 80 degrees Fahrenheit.",
            hi: "\u092F\u0939 \u092E\u093E\u0928\u0915 \u0924\u092C \u0932\u093E\u0917\u0942 \u0939\u0948 \u091C\u092C \u0915\u094B\u0908 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940 \u0905\u0902\u0926\u0930 \u092F\u093E \u092C\u093E\u0939\u0930 \u0910\u0938\u0940 \u091C\u0917\u0939 \u0915\u093E\u092E \u0915\u0930\u0947 \u091C\u0939\u093E\u0901 \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 (\u092E\u0939\u0938\u0942\u0938 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u093E \u0924\u093E\u092A\u092E\u093E\u0928) 80 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u0915\u0947 \u092C\u0930\u093E\u092C\u0930 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
            sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
            readOn: "2026-12-24",
            file: "us-or/div2J.pdf"
          }
        },
        {
          article: "OAR 437-002-0156(1)(b)(A), page J-93",
          quote: {
            lang: "en",
            text: "are exempt from the requirements of sections (3) through (10) only when the heat index is less than 90 degrees Fahrenheit."
          },
          translation: {
            en: "are exempt from the requirements of sections (3) through (10) only when the heat index is less than 90 degrees Fahrenheit.",
            hi: "\u0927\u093E\u0930\u093E (3) \u0938\u0947 (10) \u0915\u0940 \u0936\u0930\u094D\u0924\u094B\u0902 \u0938\u0947 \u091B\u0942\u091F \u0924\u092D\u0940 \u0939\u0948 \u091C\u092C \u0939\u0940\u091F \u0907\u0902\u0921\u0947\u0915\u094D\u0938 90 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u0938\u0947 \u0915\u092E \u0939\u094B\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://osha.oregon.gov/OSHARules/div2/div2J.pdf",
            sha256: "221767dec3a3d69ef17e20866b6a2589848d19da23c3ccd8ad5dfd34947d9c84",
            readOn: "2026-12-24",
            file: "us-or/div2J.pdf"
          }
        }
      ]
    }
  ],
  notes: [
    "From a heat index of 90 \xB0F the employer must pick one of three rest plans. Table 1 is the least the first plan may give; clothing, humidity and hard work must be added on top.",
    "The answer for an hour takes the plan that asks for least among those evaluated, because that is all the rule certainly asks. The NIOSH plan needs cloud cover and is not evaluated.",
    "Rest and light work are exempt below 90 \xB0F."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/us-or-2022.json",
    lawyerReviewed: false
  }
};

// data/rules/us-wa-2023.json
var us_wa_2023_default = {
  id: "us-wa-2023",
  law: "us-wa",
  country: "US",
  name: {
    en: "Washington State",
    hi: "\u0935\u0949\u0936\u093F\u0902\u0917\u091F\u0928 \u0930\u093E\u091C\u094D\u092F"
  },
  instrument: "Washington Administrative Code 296-62-095 to 296-62-09560, Outdoor heat exposure",
  authority: "Washington State Department of Labor and Industries",
  kind: "binding",
  inForce: {
    from: "2023-07-17",
    to: null
  },
  scope: {
    en: "Outdoor work, except farm work and firefighting, which have their own chapters. Being outdoors for 15 minutes or less in an hour is left out.",
    hi: "\u092C\u093E\u0939\u0930 \u0915\u093E \u0915\u093E\u092E, \u0916\u0947\u0924\u0940 \u0914\u0930 \u0905\u0917\u094D\u0928\u093F\u0936\u092E\u0928 \u0915\u094B \u091B\u094B\u0921\u093C\u0915\u0930, \u091C\u093F\u0928\u0915\u0947 \u0905\u092A\u0928\u0947 \u0905\u0927\u094D\u092F\u093E\u092F \u0939\u0948\u0902\u0964 \u090F\u0915 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 15 \u092E\u093F\u0928\u091F \u092F\u093E \u0909\u0938\u0938\u0947 \u0915\u092E \u092C\u093E\u0939\u0930 \u0930\u0939\u0928\u093E \u0936\u093E\u092E\u093F\u0932 \u0928\u0939\u0940\u0902\u0964"
  },
  covers: {
    where: [
      "outdoor-sun"
    ],
    sector: [
      "construction",
      "other"
    ],
    reason: {
      en: "These sections are for outdoor work outside agriculture. Farm work has its own chapter, 296-307, which we have not encoded.",
      hi: "\u092F\u0947 \u0927\u093E\u0930\u093E\u090F\u0901 \u0916\u0947\u0924\u0940 \u0915\u0947 \u0905\u0932\u093E\u0935\u093E \u092C\u093E\u0939\u0930 \u0915\u0947 \u0915\u093E\u092E \u0915\u0940 \u0939\u0948\u0902\u0964 \u0916\u0947\u0924\u0940 \u0915\u093E \u0905\u092A\u0928\u093E \u0905\u0927\u094D\u092F\u093E\u092F 296-307 \u0939\u0948, \u091C\u094B \u092F\u0939\u093E\u0901 \u0936\u093E\u092E\u093F\u0932 \u0928\u0939\u0940\u0902\u0964"
    }
  },
  legalMeasure: {
    en: "Outdoor air temperature.",
    hi: "\u092C\u093E\u0939\u0930 \u0915\u0940 \u0939\u0935\u093E \u0915\u093E \u0924\u093E\u092A\u092E\u093E\u0928\u0964"
  },
  clauses: [
    {
      id: "wa-t2-100",
      article: "WAC 296-62-09547, Table 2, row 2",
      quote: {
        lang: "en",
        text: "At or above 100\xB0F15 minutes/1 hour"
      },
      translation: {
        en: "At or above 100 \xB0F: 15 minutes / 1 hour",
        hi: "100 \xB0F \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930: \u0939\u0930 1 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 15 \u092E\u093F\u0928\u091F",
        status: "machine-drafted"
      },
      source: {
        url: "https://app.leg.wa.gov/wac/default.aspx?cite=296-62-09547",
        sha256: "a57116d4ff73c451f585a8395b0d79386f9cc567543cc6928de5d7a827dbb00b",
        readOn: "2026-12-24",
        file: "us-wa/wac-296-62-09547.html"
      },
      when: {
        measure: "air_c",
        op: "gte",
        value: 100,
        unit: "F",
        averaging: "instant"
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 15,
        everyMinutes: 60,
        paid: true,
        existingBreaksCount: true,
        text: {
          en: "15 minutes' rest every hour",
          hi: "\u0939\u0930 \u0918\u0902\u091F\u0947 15 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [
        {
          en: "Controls such as air-conditioning or cooler hours that keep exposure below 90 \xB0F.",
          hi: "\u090F\u092F\u0930-\u0915\u0902\u0921\u0940\u0936\u0928\u093F\u0902\u0917 \u092F\u093E \u0920\u0902\u0921\u0947 \u0938\u092E\u092F \u091C\u0948\u0938\u0947 \u0909\u092A\u093E\u092F \u091C\u094B \u0938\u093E\u092E\u0928\u093E 90 \xB0F \u0938\u0947 \u0928\u0940\u091A\u0947 \u0930\u0916\u0947\u0902\u0964"
        },
        {
          en: "Emergency response work.",
          hi: "\u0906\u092A\u093E\u0924 \u0930\u093E\u0939\u0924 \u0915\u093E \u0915\u093E\u092E\u0964"
        }
      ],
      support: [
        {
          article: "WAC 296-62-09547",
          quote: {
            lang: "en",
            text: "The employer must implement the following high heat procedures when the temperature is at or above 90 degrees Fahrenheit, unless engineering or administrative controls (such as air-conditioning or scheduling work at cooler times of the day) are used to lower employees' exposure below 90 degrees Fahrenheit."
          },
          translation: {
            en: "The employer must implement the following high heat procedures when the temperature is at or above 90 degrees Fahrenheit, unless engineering or administrative controls (such as air-conditioning or scheduling work at cooler times of the day) are used to lower employees' exposure below 90 degrees Fahrenheit.",
            hi: "\u0924\u093E\u092A\u092E\u093E\u0928 90 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u0939\u094B \u0924\u094B \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u094B \u092F\u0947 \u0924\u0947\u091C\u093C \u0917\u0930\u094D\u092E\u0940 \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E\u090F\u0901 \u0932\u093E\u0917\u0942 \u0915\u0930\u0928\u0940 \u0939\u094B\u0902\u0917\u0940, \u0938\u093F\u0935\u093E\u092F \u0924\u092C \u091C\u092C \u0907\u0902\u091C\u0940\u0928\u093F\u092F\u0930\u093F\u0902\u0917 \u092F\u093E \u092A\u094D\u0930\u092C\u0902\u0927\u0928 \u0915\u0947 \u0909\u092A\u093E\u092F\u094B\u0902 (\u091C\u0948\u0938\u0947 \u090F\u092F\u0930-\u0915\u0902\u0921\u0940\u0936\u0928\u093F\u0902\u0917 \u092F\u093E \u0926\u093F\u0928 \u0915\u0947 \u0920\u0902\u0921\u0947 \u0938\u092E\u092F \u092E\u0947\u0902 \u0915\u093E\u092E) \u0938\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u093F\u092F\u094B\u0902 \u0915\u093E \u0938\u093E\u092E\u0928\u093E 90 \u0921\u093F\u0917\u094D\u0930\u0940 \u0938\u0947 \u0928\u0940\u091A\u0947 \u0932\u093E\u092F\u093E \u0917\u092F\u093E \u0939\u094B\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://app.leg.wa.gov/wac/default.aspx?cite=296-62-09547",
            sha256: "a57116d4ff73c451f585a8395b0d79386f9cc567543cc6928de5d7a827dbb00b",
            readOn: "2026-12-24",
            file: "us-wa/wac-296-62-09547.html"
          }
        }
      ]
    },
    {
      id: "wa-t2-90",
      article: "WAC 296-62-09547, Table 2, row 1",
      quote: {
        lang: "en",
        text: "At or above 90\xB0F10 minutes/2 hours"
      },
      translation: {
        en: "At or above 90 \xB0F: 10 minutes / 2 hours",
        hi: "90 \xB0F \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930: \u0939\u0930 2 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 10 \u092E\u093F\u0928\u091F",
        status: "machine-drafted"
      },
      source: {
        url: "https://app.leg.wa.gov/wac/default.aspx?cite=296-62-09547",
        sha256: "a57116d4ff73c451f585a8395b0d79386f9cc567543cc6928de5d7a827dbb00b",
        readOn: "2026-12-24",
        file: "us-wa/wac-296-62-09547.html"
      },
      when: {
        measure: "air_c",
        op: "gte",
        value: 90,
        unit: "F",
        averaging: "instant"
      },
      duty: {
        kind: "rest",
        strength: "required",
        minutes: 10,
        everyMinutes: 120,
        paid: true,
        existingBreaksCount: true,
        text: {
          en: "10 minutes' rest every 2 hours",
          hi: "\u0939\u0930 2 \u0918\u0902\u091F\u0947 \u092E\u0947\u0902 10 \u092E\u093F\u0928\u091F \u0906\u0930\u093E\u092E"
        }
      },
      exceptions: [
        {
          en: "Controls such as air-conditioning or cooler hours that keep exposure below 90 \xB0F.",
          hi: "\u090F\u092F\u0930-\u0915\u0902\u0921\u0940\u0936\u0928\u093F\u0902\u0917 \u092F\u093E \u0920\u0902\u0921\u0947 \u0938\u092E\u092F \u091C\u0948\u0938\u0947 \u0909\u092A\u093E\u092F \u091C\u094B \u0938\u093E\u092E\u0928\u093E 90 \xB0F \u0938\u0947 \u0928\u0940\u091A\u0947 \u0930\u0916\u0947\u0902\u0964"
        },
        {
          en: "Emergency response work.",
          hi: "\u0906\u092A\u093E\u0924 \u0930\u093E\u0939\u0924 \u0915\u093E \u0915\u093E\u092E\u0964"
        }
      ],
      support: [
        {
          article: "WAC 296-62-09547",
          quote: {
            lang: "en",
            text: "The employer must implement the following high heat procedures when the temperature is at or above 90 degrees Fahrenheit, unless engineering or administrative controls (such as air-conditioning or scheduling work at cooler times of the day) are used to lower employees' exposure below 90 degrees Fahrenheit."
          },
          translation: {
            en: "The employer must implement the following high heat procedures when the temperature is at or above 90 degrees Fahrenheit, unless engineering or administrative controls (such as air-conditioning or scheduling work at cooler times of the day) are used to lower employees' exposure below 90 degrees Fahrenheit.",
            hi: "\u0924\u093E\u092A\u092E\u093E\u0928 90 \u0921\u093F\u0917\u094D\u0930\u0940 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u0939\u094B \u0924\u094B \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E \u0915\u094B \u092F\u0947 \u0924\u0947\u091C\u093C \u0917\u0930\u094D\u092E\u0940 \u0915\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E\u090F\u0901 \u0932\u093E\u0917\u0942 \u0915\u0930\u0928\u0940 \u0939\u094B\u0902\u0917\u0940, \u0938\u093F\u0935\u093E\u092F \u0924\u092C \u091C\u092C \u0907\u0902\u091C\u0940\u0928\u093F\u092F\u0930\u093F\u0902\u0917 \u092F\u093E \u092A\u094D\u0930\u092C\u0902\u0927\u0928 \u0915\u0947 \u0909\u092A\u093E\u092F\u094B\u0902 (\u091C\u0948\u0938\u0947 \u090F\u092F\u0930-\u0915\u0902\u0921\u0940\u0936\u0928\u093F\u0902\u0917 \u092F\u093E \u0926\u093F\u0928 \u0915\u0947 \u0920\u0902\u0921\u0947 \u0938\u092E\u092F \u092E\u0947\u0902 \u0915\u093E\u092E) \u0938\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u093F\u092F\u094B\u0902 \u0915\u093E \u0938\u093E\u092E\u0928\u093E 90 \u0921\u093F\u0917\u094D\u0930\u0940 \u0938\u0947 \u0928\u0940\u091A\u0947 \u0932\u093E\u092F\u093E \u0917\u092F\u093E \u0939\u094B\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://app.leg.wa.gov/wac/default.aspx?cite=296-62-09547",
            sha256: "a57116d4ff73c451f585a8395b0d79386f9cc567543cc6928de5d7a827dbb00b",
            readOn: "2026-12-24",
            file: "us-wa/wac-296-62-09547.html"
          }
        }
      ]
    },
    {
      id: "wa-09530",
      article: "WAC 296-62-09530(1)",
      quote: {
        lang: "en",
        text: "Employers of employees exposed to temperatures at or above those listed in Table 1 of this section must:"
      },
      translation: {
        en: "Employers of employees exposed to temperatures at or above those listed in Table 1 of this section must:",
        hi: "\u091C\u093F\u0928 \u0928\u093F\u092F\u094B\u0915\u094D\u0924\u093E\u0913\u0902 \u0915\u0947 \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940 \u0907\u0938 \u0927\u093E\u0930\u093E \u0915\u0940 \u0938\u093E\u0930\u0923\u0940 1 \u092E\u0947\u0902 \u0926\u093F\u090F \u0924\u093E\u092A\u092E\u093E\u0928 \u092F\u093E \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u0915\u093E\u092E \u0915\u0930\u0924\u0947 \u0939\u094B\u0902, \u0909\u0928\u094D\u0939\u0947\u0902 \u092F\u0947 \u0915\u0930\u0928\u093E \u0939\u094B\u0917\u093E:",
        status: "machine-drafted"
      },
      source: {
        url: "https://app.leg.wa.gov/wac/default.aspx?cite=296-62-09530",
        sha256: "a0f46893ab58d2331c25139c52e2d6389bf070ba91629911caad2e416f0d77ee",
        readOn: "2026-12-24",
        file: "us-wa/wac-296-62-09530.html"
      },
      when: {
        measure: "air_c",
        op: "gte",
        value: 80,
        unit: "F",
        averaging: "instant"
      },
      duty: {
        kind: "procedure",
        strength: "required",
        text: {
          en: "a heat programme with water, shade and emergency steps",
          hi: "\u092A\u093E\u0928\u0940, \u091B\u093E\u092F\u093E \u0914\u0930 \u0906\u092A\u093E\u0924 \u0915\u0926\u092E\u094B\u0902 \u0935\u093E\u0932\u093E \u0917\u0930\u094D\u092E\u0940 \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E"
        }
      },
      exceptions: [],
      support: [
        {
          article: "WAC 296-62-09530, Table 1, row 2",
          quote: {
            lang: "en",
            text: "All other clothing 80\xB0F"
          },
          translation: {
            en: "All other clothing: 80 \xB0F",
            hi: "\u092C\u093E\u0915\u0940 \u0938\u092D\u0940 \u0915\u092A\u0921\u093C\u0947: 80 \xB0F",
            status: "machine-drafted"
          },
          source: {
            url: "https://app.leg.wa.gov/wac/default.aspx?cite=296-62-09530",
            sha256: "a0f46893ab58d2331c25139c52e2d6389bf070ba91629911caad2e416f0d77ee",
            readOn: "2026-12-24",
            file: "us-wa/wac-296-62-09530.html"
          }
        },
        {
          article: "WAC 296-62-09510(4)",
          quote: {
            lang: "en",
            text: "Does not apply to work within the scope of chapter 296-305 WAC, Safety standards for firefighters or chapter 296-307 WAC, Safety standards for agriculture."
          },
          translation: {
            en: "Does not apply to work within the scope of chapter 296-305 WAC, Safety standards for firefighters or chapter 296-307 WAC, Safety standards for agriculture.",
            hi: "\u0905\u0927\u094D\u092F\u093E\u092F 296-305 WAC (\u0905\u0917\u094D\u0928\u093F\u0936\u092E\u0928 \u0915\u0930\u094D\u092E\u0940) \u0914\u0930 \u0905\u0927\u094D\u092F\u093E\u092F 296-307 WAC (\u0916\u0947\u0924\u0940) \u0915\u0947 \u0926\u093E\u092F\u0930\u0947 \u0915\u0947 \u0915\u093E\u092E \u092A\u0930 \u0932\u093E\u0917\u0942 \u0928\u0939\u0940\u0902\u0964",
            status: "machine-drafted"
          },
          source: {
            url: "https://app.leg.wa.gov/wac/default.aspx?cite=296-62-09510",
            sha256: "afa336047b470bd74921be265e80ae3fc13097642a01182db374a1e098979a05",
            readOn: "2026-12-24",
            file: "us-wa/wac-296-62-09510.html"
          }
        }
      ]
    }
  ],
  notes: [
    "In non-breathable clothing the first threshold is 52 \xB0F instead of 80 \xB0F. That is stated, not evaluated.",
    "The rule says its Table 1 temperatures were made from Washington data and do not suit other states. We show them elsewhere only to compare the laws."
  ],
  encoded: {
    first: "2026-12-24, AI model (Claude), first reading of the text",
    second: "2026-12-24, AI model (Claude), read again from the text; see data/second-reading/us-wa-2023.json",
    lawyerReviewed: false
  }
};

// src/core/rules.ts
var RULES_VERSION = "2026-12-25.1";
var RULES = [
  in_1998_default,
  in_2026_default,
  in_ga_factories_default,
  qa_2021_default,
  cn_2012_default,
  sg_2023_default,
  sg_2024_default,
  sg_2026_default,
  kr_2025_default,
  jp_2025_default,
  jp_2026_default,
  es_2023_default,
  us_ca_2015_default,
  us_wa_2023_default,
  us_or_2022_default,
  niosh_2016_default
];
var NIOSH = niosh_2016_default;

// src/core/evaluate.ts
var DEFAULT_SETTING = {
  where: "outdoor-sun",
  work: "heavy",
  sector: "construction",
  usedToHeat: true,
  longWork: true
};
var LAW_ORDER = ["in", "in-ga", "qa", "cn", "sg", "kr", "jp", "es", "us-ca", "us-wa", "us-or"];
function dayFacts(hours) {
  let max;
  for (const h of hours) if (h.air && (!max || h.air.value > max.value)) max = h.air;
  return { max, complete: hours.length > 0 && hours.every((h) => h.air) };
}
var minutesOf = (c) => restPerHour(c.duty);
function leastOption(clauses, hours) {
  const plans = groupBy(
    clauses.flatMap((c, i) => c.option && c.when ? [{ c, h: hours[i] }] : []),
    ({ c }) => c.option
  );
  const level = (h) => stateRank(h.state) + (h.lean === "over" ? 0.5 : 0);
  const levels = [...new Set([...plans.values()].flat().map(({ h }) => level(h)))];
  const kept = /* @__PURE__ */ new Set();
  for (const l of levels) {
    const asks = [...plans.values()].map(
      (plan) => plan.filter(({ h }) => level(h) >= l).reduce(
        (a, b) => a && minutesOf(a.c) >= minutesOf(b.c) ? a : b,
        void 0
      )
    );
    if (asks.some((a) => !a)) continue;
    const least = asks.reduce(
      (a, b) => minutesOf(b.c) < minutesOf(a.c) ? b : a
    );
    kept.add(least.h);
  }
  return [...kept];
}
function evaluateHour(rule2, h, s, day2) {
  const evaluated = rule2.clauses.filter((c) => c.when);
  const clauses = evaluated.map(
    (c) => ({
      clauseId: c.id,
      ...evaluateTest(c.when, h, s, day2)
    })
  );
  const dutyOf = (id) => evaluated.find((c) => c.id === id).duty;
  const hasRequired = evaluated.some((c) => c.duty.strength === "required");
  const pool = [
    ...clauses.filter((_, i) => !evaluated[i]?.option),
    ...leastOption(evaluated, clauses)
  ].filter((c) => !hasRequired || dutyOf(c.clauseId).strength === "required");
  const byStrength = (a, b) => compareDuties(dutyOf(a.clauseId), dutyOf(b.clauseId));
  const state = pool.reduce(
    (a, c) => stateRank(c.state) > stateRank(a) ? c.state : a,
    "not"
  );
  const top = pool.filter((c) => c.state === state);
  const over = top.filter((c) => c.lean === "over");
  const strongest = [...over.length ? over : top].sort(byStrength)[0];
  if (stateRank(state) < stateRank("may") || !strongest)
    return { state, strongest: null, possible: null, clauses };
  const stronger = (lean) => pool.filter((c) => c.state === "may" && c.lean === lean && byStrength(c, strongest) < 0).sort(byStrength)[0];
  return {
    state,
    lean: state === "may" ? strongest.lean : void 0,
    strongest: strongest.clauseId,
    possible: (stronger("over") ?? stronger("under"))?.clauseId ?? null,
    clauses
  };
}
var inForce = (v, date) => (v.inForce.from ?? "0000") <= date && date <= (v.inForce.to ?? "9999");
var NEEDS = /* @__PURE__ */ new Set(["NEEDS_OFFICIAL_WARNING", "NEEDS_OFFICIAL_FORECAST", "INDOOR_NO_READING"]);
var covers = (rule2, s) => (rule2.covers?.where?.includes(s.where) ?? true) && (rule2.covers?.sector?.includes(s.sector) ?? true);
function evaluateLaw(versions, hours, s, day2, asOf) {
  const first = versions[0];
  const rule2 = versions.find((v) => inForce(v, asOf));
  if (!rule2) {
    const starts = versions.map((v) => v.inForce.from).sort();
    const base2 = { law: first.law, name: first.name, version: null, hours: [] };
    return { ...base2, status: "notRead", startsOn: starts[0] };
  }
  const base = { law: rule2.law, name: rule2.name, version: rule2.id };
  if (rule2.clauses.every((c) => !c.when)) return { ...base, status: "noNumber", hours: [] };
  if (!covers(rule2, s))
    return rule2.covers?.hideOutside ? null : { ...base, status: "outOfScope", reason: rule2.covers?.reason, hours: [] };
  const out = hours.map((h) => evaluateHour(rule2, h, s, day2));
  const needs = out.length > 0 && out.every(
    (h) => h.state === "unknown" && h.clauses.some((c) => c.reasons.some((code) => NEEDS.has(code)))
  );
  return { ...base, status: needs ? "needsInput" : "evaluated", hours: out };
}
function dayHours(place, date, readings, where, estimator2) {
  return dayColumns(date, place.zone).map((column) => {
    const mine = readings.filter((r) => r.utc >= column.startUtc && r.utc < column.endUtc);
    const first = mine.find((r) => r.from === "meter") ?? mine[0];
    return estimator2.hour(place, mine, where, localClock(first?.utc ?? column.startUtc, place.zone));
  });
}
function evaluateDay(o) {
  const setting = { ...DEFAULT_SETTING, ...o.setting };
  const lawAsOf = parseDate(o.lawAsOf ?? o.date);
  const hours = dayHours(o.place, o.date, o.readings, setting.where, o.estimator);
  const day2 = dayFacts(hours);
  const health2 = o.rules.filter((r) => r.kind === "guidance");
  const byLaw = groupBy(
    o.rules.filter((r) => r.kind !== "guidance"),
    (r) => r.law
  );
  const place = (law) => {
    if (law === o.place.homeLaw) return -1;
    const i = LAW_ORDER.indexOf(law);
    return i < 0 ? LAW_ORDER.length : i;
  };
  const laws = [...byLaw.values()].sort((a, b) => place(a[0].law) - place(b[0].law)).flatMap((versions) => evaluateLaw(versions, hours, setting, day2, lawAsOf) ?? []);
  return {
    place: o.place,
    date: o.date,
    setting,
    lawAsOf,
    hours,
    health: evaluateLaw(health2.length ? health2 : [NIOSH], hours, setting, day2, lawAsOf),
    laws,
    rulesVersion: RULES_VERSION
  };
}

// src/core/meter-csv.ts
var PLAIN = {
  time: { kind: "time" },
  datetime: { kind: "time" },
  date_time: { kind: "time" },
  timestamp: { kind: "time" },
  \u0938\u092E\u092F: { kind: "time" },
  date: { kind: "date" },
  \u0924\u093E\u0930\u0940\u0916: { kind: "date" },
  \u0926\u093F\u0928\u093E\u0902\u0915: { kind: "date" }
};
for (const n of [
  "rh",
  "humidity",
  "relative_humidity",
  "rh_percent",
  "humidity_percent",
  "relative_humidity_percent"
])
  PLAIN[n] = { kind: "value", field: "rh", fahrenheit: false };
for (const n of ["wind_m_s", "wind_speed_m_s", "wind_ms"])
  PLAIN[n] = { kind: "value", field: "windMs", fahrenheit: false };
PLAIN.accuracy_c = { kind: "value", field: "accuracyC", fahrenheit: false };
var CLOCK = String.raw`(\d{1,2})(?::|\.)(\d{2})(?::\d{2}(?:[.,]\d+)?)?\s*([ap])?\.?m?\.?\s*(z|[+-]\d{2}:?\d{2})?`;
var ISO = new RegExp(String.raw`^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:t|\s+)${CLOCK}$`);
var SLASH = new RegExp(String.raw`^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})(?:,?\s+)${CLOCK}$`);
var NAMED = new RegExp(String.raw`^(\d{1,2})[-\s]([a-z]{3})[a-z]*[-\s,]+(\d{4})(?:,?\s+)${CLOCK}$`);

// src/core/sun.ts
var RAD = Math.PI / 180;
var sin = (d) => Math.sin(d * RAD);
var cos = (d) => Math.cos(d * RAD);
var wrap = (x, n) => (x % n + n) % n;
function sunPosition(utc, lat, lon) {
  const T = (utc / 864e5 + 24405875e-1 - 2451545) / 36525;
  const meanLongitude = wrap(280.46646 + T * (36000.76983 + T * 3032e-7), 360);
  const anomaly = 357.52911 + T * (35999.05029 - 1537e-7 * T);
  const e = 0.016708634 - T * (42037e-9 + 1267e-10 * T);
  const centre = sin(anomaly) * (1.914602 - T * (4817e-6 + 14e-6 * T)) + sin(2 * anomaly) * (0.019993 - 101e-6 * T) + sin(3 * anomaly) * 289e-6;
  const node = 125.04 - 1934.136 * T;
  const longitude = meanLongitude + centre - 569e-5 - 478e-5 * sin(node);
  const tilt = 23 + (26 + (21.448 - T * (46.815 + T * (59e-5 - T * 1813e-6))) / 60) / 60 + 256e-5 * cos(node);
  const declination = Math.asin(sin(tilt) * sin(longitude)) / RAD;
  const y = Math.tan(tilt * RAD / 2) ** 2;
  const equationOfTime = 4 / RAD * (y * sin(2 * meanLongitude) - 2 * e * sin(anomaly) + 4 * e * y * sin(anomaly) * cos(2 * meanLongitude) - 0.5 * y * y * sin(4 * meanLongitude) - 1.25 * e * e * sin(2 * anomaly));
  const hourAngle = wrap(wrap(utc, 864e5) / 6e4 + equationOfTime + 4 * lon, 1440) / 4 - 180;
  const cosZenith = sin(lat) * sin(declination) + cos(lat) * cos(declination) * cos(hourAngle);
  const elevation = 90 - Math.acos(Math.min(1, Math.max(-1, cosZenith))) / RAD;
  const azimuth = wrap(
    Math.atan2(sin(hourAngle), cos(hourAngle) * sin(lat) - Math.tan(declination * RAD) * cos(lat)) / RAD + 180,
    360
  );
  return { elevation, azimuth, declination, equationOfTime };
}

// src/core/words.ts
var MONTHS_HI = "\u091C\u0928\u0935\u0930\u0940 \u092B\u093C\u0930\u0935\u0930\u0940 \u092E\u093E\u0930\u094D\u091A \u0905\u092A\u094D\u0930\u0948\u0932 \u092E\u0908 \u091C\u0942\u0928 \u091C\u0941\u0932\u093E\u0908 \u0905\u0917\u0938\u094D\u0924 \u0938\u093F\u0924\u0902\u092C\u0930 \u0905\u0915\u094D\u091F\u0942\u092C\u0930 \u0928\u0935\u0902\u092C\u0930 \u0926\u093F\u0938\u0902\u092C\u0930".split(" ");
var MONTHS_EN = "January February March April May June July August September October November December".split(" ");

// src/proof/run.ts
var loading;
var estimator = () => {
  loading ??= createEstimator();
  return loading;
};
var rule = (id) => RULES.find((r) => r.id === id);
function clauseSource(ruleId, clauseId) {
  const c = rule(ruleId).clauses.find((x) => x.id === clauseId);
  const s = c?.source;
  if (!c || !s) throw new Error(`No clause ${clauseId} in ${ruleId}`);
  return { title: rule(ruleId).instrument, where: c.article, url: s.url };
}
var exact = (value) => ({
  value,
  lo: value,
  hi: value,
  from: "meter",
  count: 1,
  mean: value
});
function clause(ruleId, clauseId, held, setting = {}) {
  const law = hourOf(ruleId, held, setting);
  return law.clauses.find((c) => c.clauseId === clauseId);
}
function hourOf(ruleId, held, setting = {}) {
  const input = {
    clock: { date: "2026-07-01", hour: 12, minute: 0 },
    readings: [],
    problems: [],
    ...held
  };
  return evaluateHour(
    rule(ruleId),
    input,
    { ...DEFAULT_SETTING, ...setting },
    { max: held.air, complete: held.air !== void 0 }
  );
}
var PLACES = {
  doha: { lat: 25.2854, lon: 51.531, zone: "Asia/Qatar" },
  chongqing: { lat: 29.563, lon: 106.5516, zone: "Asia/Shanghai" },
  seoul: { lat: 37.5665, lon: 126.978, zone: "Asia/Seoul" },
  tokyo: { lat: 35.6895, lon: 139.6917, zone: "Asia/Tokyo" },
  singapore: { lat: 1.3521, lon: 103.8198, zone: "Asia/Singapore" },
  patna: { lat: 25.5941, lon: 85.1376, zone: "Asia/Kolkata" }
};
async function day(city, date, hour, o = {}) {
  const place = PLACES[city];
  const utc = zonedToUtc(date, hour, o.minute ?? 0, place.zone)[0];
  return evaluateDay({
    place,
    date,
    readings: o.reading ? [{ ...o.reading, utc, from: "meter" }] : [],
    setting: o.setting ?? {},
    rules: RULES,
    estimator: await estimator()
  });
}
var lawOf = (r, law) => {
  const found = r.laws.find((l) => l.law === law);
  if (!found) throw new Error(`No row for ${law}`);
  return found;
};
var yesNo = (c) => c.state === "applied" ? "yes" : c.state === "not" ? "no" : c.state;

// src/proof/laws.ts
var check = (id, claim, source, expected, run) => ({
  id,
  claim,
  source,
  expected,
  run
});
var qa = (wbgt2) => clause("qa-2021", "qa-4-9", { wbgt: exact(wbgt2) }).state === "applied" ? "stop" : "no stop";
var ban = async (date, hour, minute = 0) => {
  const r = lawOf(await day("doha", date, hour, { minute }), "qa");
  const c = r.hours[hour]?.clauses.find((x) => x.clauseId === "qa-2");
  if (!c) throw new Error("No midday ban");
  return c.part ? `until ${c.part.to}` : yesNo(c);
};
var DECREE = "qa-4-9";
var qatar = {
  id: "qatar",
  title: "Qatar: the limit and the midday ban",
  about: "The Arabic says work stops when the reading is more than 32.1, and at set hours in summer whatever the reading.",
  checks: [
    check(
      "Q1",
      "Qatar's limit is not reached at exactly 32.1",
      clauseSource("qa-2021", DECREE),
      "no stop",
      () => qa(32.1)
    ),
    check("Q2", "It is reached at 32.11", clauseSource("qa-2021", DECREE), "stop", () => qa(32.11)),
    check(
      "Q3",
      "The midday ban starts on 1 June: at 10:30 on 31 May and on 1 June",
      clauseSource("qa-2021", "qa-2"),
      "no, yes",
      async () => `${await ban("2026-05-31", 10, 30)}, ${await ban("2026-06-01", 10, 30)}`
    ),
    check(
      "Q4",
      "and ends after 15 September: at 11:00 on the 15th and on the 16th",
      clauseSource("qa-2021", "qa-2"),
      "yes, no",
      async () => `${await ban("2026-09-15", 11)}, ${await ban("2026-09-16", 11)}`
    ),
    check(
      "Q5",
      "It runs from 10:00 to 15:30: the hours 9, 10, 15 and 16 on 1 July",
      clauseSource("qa-2021", "qa-2"),
      "no, yes, until 15:30, no",
      async () => (await Promise.all([9, 10, 15, 16].map((h) => ban("2026-07-01", h)))).join(", ")
    )
  ]
};
var forecast = (high, clauseId) => clause("cn-2012", clauseId, {}, { forecastHighC: high });
var cnDuty = (id) => rule("cn-2012").clauses.find((c) => c.id === id)?.duty;
var tier = (high) => ["cn-8-1", "cn-8-2", "cn-8-3"].find((id) => forecast(high, id).state === "applied");
var answer = (high) => {
  const id = tier(high);
  if (!id) return "no";
  const d = cnDuty(id);
  return d.kind === "limit-hours" ? `${d.maxHours} h` : d.kind;
};
var china = {
  id: "china",
  title: "China: three tiers on the forecast",
  about: "China's 2012 measure acts on the day's official forecast high. Its Article 24 says the number named is included.",
  checks: [
    check(
      "C1",
      "China stops outdoor work at a forecast of 40.0 \xB0C",
      clauseSource("cn-2012", "cn-8-1"),
      "stop",
      () => answer(40)
    ),
    check(
      "C2",
      "At 39.9 \xB0C the day is limited to 6 hours",
      clauseSource("cn-2012", "cn-8-2"),
      "6 h",
      () => answer(39.9)
    ),
    check(
      "C3",
      "with none in the hottest 3 hours",
      clauseSource("cn-2012", "cn-8-2"),
      "3 h",
      () => `${cnDuty(tier(39.9)).notInHottestHours} h`
    ),
    check(
      "C4",
      "37.0 \xB0C is already in the 6-hour tier",
      clauseSource("cn-2012", "cn-8-2"),
      "6 h",
      () => answer(37)
    ),
    check(
      "C5",
      "36.9 \xB0C means rotating work and no overtime",
      clauseSource("cn-2012", "cn-8-3"),
      "rotate",
      () => answer(36.9)
    ),
    check(
      "C6",
      "35.0 \xB0C counts and 34.9 \xB0C does not",
      clauseSource("cn-2012", "cn-8-3"),
      "yes, no",
      () => [35, 34.9].map((t) => tier(t) ? "yes" : "no").join(", ")
    )
  ]
};
var SG_FAQ = {
  title: "Ministry of Manpower, FAQs on heat stress measures for outdoor work",
  url: "https://www.mom.gov.sg/heat-stress-measures-for-outdoor-work/faqs-on-heat-stress-measures-for-outdoor-work"
};
var faq = (where) => ({ ...SG_FAQ, where });
var sg = (wbgt2) => hourOf("sg-2026", { wbgt: exact(wbgt2) });
var sgDuty = (id) => rule("sg-2026").clauses.find((c) => c.id === id)?.duty;
var sgRest = (wbgt2) => {
  const c = sg(wbgt2).clauses.find((x) => x.clauseId === "sg-2026-10");
  return c?.state === "applied" ? sgDuty("sg-2026-10").minutes : "none";
};
var met = (breaks, worked) => breaksMeet(sgDuty("sg-2026-10"), breaks, worked) ? "met" : "not met";
var singapore = {
  id: "singapore",
  title: "Singapore: rest by the hour",
  about: "The ministry's figures, and its own answers about what counts as a break.",
  checks: [
    check(
      "S1",
      "Singapore asks 10 minutes of rest an hour at 32.0, for heavy work",
      clauseSource("sg-2026", "sg-2026-10"),
      10,
      () => sgRest(32)
    ),
    check(
      "S2",
      "It requires none at 31.99",
      clauseSource("sg-2026", "sg-2026-10"),
      "none",
      () => sgRest(31.99)
    ),
    check(
      "S3",
      "At 33.0 the required rest is still 10 minutes; 15 is recommended",
      clauseSource("sg-2026", "sg-2026-15"),
      "10 required, 15 recommended",
      () => {
        const applied = sg(33).clauses.filter((c) => c.state === "applied");
        return applied.map((c) => sgDuty(c.clauseId)).filter((d) => d.kind === "rest").map((d) => `${d.minutes} ${d.strength}`).sort().join(", ");
      }
    ),
    check(
      "S4",
      "The version changes on 1 December 2026",
      {
        ...clauseSource("sg-2026", "sg-2026-10"),
        where: 'heat stress chart, "effective from 1 December 2026"'
      },
      "sg-2024, sg-2026",
      async () => (await Promise.all(
        ["2026-11-30", "2026-12-01"].map(async (d) => lawOf(await day("singapore", d, 12), "sg").version)
      )).join(", ")
    ),
    check(
      "S5",
      "A 10-minute break may not be split into 5 and 5",
      faq("can the break be split"),
      "not met",
      () => met(
        [
          { atMinute: 10, minutes: 5 },
          { atMinute: 40, minutes: 5 }
        ],
        60
      )
    ),
    check(
      "S6",
      "100 minutes of work and then 20 of rest does not do",
      faq("can the rest be combined for every 2 hours"),
      "not met",
      () => met([{ atMinute: 100, minutes: 20 }], 120)
    ),
    check(
      "S7",
      "A 15-minute tea break inside the hour counts",
      faq("a scheduled 15-minute tea break"),
      "met",
      () => met([{ atMinute: 30, minutes: 15 }], 60)
    ),
    check(
      "S8",
      "The heat breaks are paid time",
      faq("are the breaks paid"),
      true,
      () => sgDuty("sg-2026-10").paid === true
    )
  ]
};
var kr = (kmaC) => hourOf("kr-2025", { kmaC: exact(kmaC) });
var krDuty = (id) => rule("kr-2025").clauses.find((c) => c.id === id)?.duty;
var krLaw = async (date) => lawOf(await day("seoul", date, 12), "kr").status;
var inWords = {
  notRead: "cannot say",
  evaluated: "in force"
};
var began = (before, after) => [before, after].map((x) => inWords[x] ?? x).join(", then ");
var korea = {
  id: "korea",
  title: "South Korea: apparent temperature",
  about: "Since July 2025 two lines: 31 \xB0C for heat-wave work and 33 \xB0C for a rest every two hours.",
  checks: [
    check(
      "K1",
      "Korea asks 20 minutes of rest within every 2 hours at 33.0",
      clauseSource("kr-2025", "kr-560-3"),
      "20/120",
      () => {
        const d = krDuty(kr(33).strongest);
        return `${d.minutes}/${d.everyMinutes}`;
      }
    ),
    check(
      "K2",
      "At 32.99 it asks for one of three measures",
      clauseSource("kr-2025", "kr-560-2"),
      "one-of",
      () => krDuty(kr(32.99).strongest).kind
    ),
    check(
      "K3",
      "31.0 is heat-wave work and 30.99 is not",
      clauseSource("kr-2025", "kr-560-2"),
      "yes, no",
      () => [31, 30.99].map((t) => kr(t).state === "applied" ? "yes" : "no").join(", ")
    ),
    check(
      "K4",
      "The rule began on 17 July 2025: asked on the 16th and the 17th",
      { ...clauseSource("kr-2025", "kr-560-3"), where: "amendment note \uC2E0\uC124 2025. 7. 17." },
      "cannot say, then in force",
      async () => began(await krLaw("2025-07-16"), await krLaw("2025-07-17"))
    )
  ]
};
var hot = (wbgt2, air2) => clause("jp-2026", "jp-612-2-2026", { wbgt: exact(wbgt2), air: exact(air2) }).state === "applied" ? "yes" : "no";
var circular = rule("jp-2026").clauses[0]?.support?.[0];
var jpSource = {
  title: "Ministry of Health, Labour and Welfare circular \u57FA\u767A0520\u7B2C6\u53F7",
  where: circular?.article ?? "",
  url: circular?.source?.url ?? ""
};
var jpOn = async (date) => lawOf(await day("tokyo", date, 12), "jp");
var japan = {
  id: "japan",
  title: "Japan: what makes a place hot",
  about: 'The article says "hot place"; the circular gives the two numbers.',
  checks: [
    check("J1", "In Japan a WBGT of 28.0 makes a hot place", jpSource, "yes", () => hot(28, 25)),
    check("J2", "So does an air temperature of 31.0", jpSource, "yes", () => hot(20, 31)),
    check("J3", "27.99 with 30.99 does not", jpSource, "no", () => hot(27.99, 30.99)),
    check(
      "J4",
      "The rule began on 1 June 2025",
      clauseSource("jp-2025", "jp-612-2-2025"),
      "cannot say, then in force",
      async () => began((await jpOn("2025-05-31")).status, (await jpOn("2025-06-01")).status)
    ),
    check(
      "J5",
      "Its wording changed on 1 April 2026",
      clauseSource("jp-2026", "jp-612-2-2026"),
      "the 2025 text, then the 2026 text",
      async () => [await jpOn("2026-03-31"), await jpOn("2026-04-01")].map((r) => (r.version ?? "none").replace(/^jp-(\d+)$/, "the $1 text")).join(", then ")
    )
  ]
};
var air = (f) => exact((f - 32) * 5 / 9);
var ca = (id, airC, sector = "construction") => clause("us-ca-2015", id, { air: exact(airC) }, { sector });
var rests = (ruleId, held, plan) => {
  const r = rule(ruleId);
  const found = hourOf(ruleId, held).clauses.flatMap((h) => {
    const c = r.clauses.find((x) => x.id === h.clauseId);
    return c && h.state === "applied" && c.duty.kind === "rest" && c.option === plan ? [c.duty] : [];
  });
  const most = found.sort(
    (a, b) => b.minutes / b.everyMinutes - a.minutes / a.everyMinutes
  )[0];
  return most ? `${most.minutes}/${most.everyMinutes}` : "none";
};
var light = (hi) => hourOf("us-or-2022", { heatIndexF: exact(hi) }, { work: "light" }).state === "applied" ? "covered" : "exempt";
var unitedStates = {
  id: "united-states",
  title: "California, Washington and Oregon",
  about: 'Three states, three measures, and the difference between "exceeds" and "equals or exceeds".',
  checks: [
    check(
      "U1",
      "California asks for shade above, not at, 80 \xB0F",
      clauseSource("us-ca-2015", "ca-d-1"),
      "no, yes",
      () => [80, 80.1].map((f) => yesNo(ca("ca-d-1", air(f).value))).join(", ")
    ),
    check(
      "U2",
      "High-heat procedures start at exactly 95 \xB0F, which is 35.0 \xB0C",
      clauseSource("us-ca-2015", "ca-e"),
      "yes",
      () => yesNo(ca("ca-e", 35))
    ),
    check(
      "U3",
      "Only farm work gets the 10-minute rest every 2 hours at 95 \xB0F",
      clauseSource("us-ca-2015", "ca-e-6"),
      "farm yes, building no",
      () => `farm ${yesNo(ca("ca-e-6", 35, "agriculture"))}, building ${yesNo(ca("ca-e-6", 35))}`
    ),
    check(
      "U4",
      "In Washington 32.2 \xB0C is below 90 \xB0F, and 90 \xB0F brings 10 minutes in 2 hours",
      clauseSource("us-wa-2023", "wa-t2-90"),
      "none, 10/120",
      () => `${rests("us-wa-2023", { air: exact(32.2) })}, ${rests("us-wa-2023", { air: air(90) })}`
    ),
    check(
      "U5",
      "From 100 \xB0F it is 15 minutes an hour",
      clauseSource("us-wa-2023", "wa-t2-100"),
      "15/60",
      () => rests("us-wa-2023", { air: air(100) })
    ),
    check(
      "U6",
      "Oregon's Table 1 at heat index 90 and 100",
      clauseSource("us-or-2022", "or-t1-90"),
      "10/120, 15/60",
      () => [90, 100].map((v) => rests("us-or-2022", { heatIndexF: exact(v) }, "Table 1")).join(", ")
    ),
    check(
      "U7",
      "Oregon's Table 2 at 90, 95, 100 and 105",
      clauseSource("us-or-2022", "or-t2-90"),
      "10/120, 20/60, 30/60, 40/60",
      () => [90, 95, 100, 105].map((v) => rests("us-or-2022", { heatIndexF: exact(v) }, "Table 2")).join(", ")
    ),
    check(
      "U8",
      "In Oregon light work is exempt below 90 \xB0F: at 85 and at 90",
      { ...clauseSource("us-or-2022", "or-4"), where: "OAR 437-002-0156(1)(b)(A), page J-93" },
      "exempt, covered",
      () => `${light(85)}, ${light(90)}`
    )
  ]
};
var warned = (officialWarning) => clause("es-2023", "es-da-3", {}, officialWarning ? { officialWarning } : {});
var spain = {
  id: "spain",
  title: "Spain: the weather agency's warning",
  about: "Spain sets two conditions: an official warning, which this tool cannot know unless you type it, and other measures not being enough, which it cannot know at all.",
  checks: [
    check(
      "E1",
      "An orange or red warning alone is not enough to say the duty applied, only that it may have; a yellow one brings none",
      clauseSource("es-2023", "es-da-3"),
      "may, may, not",
      () => ["orange", "red", "yellow"].map((w) => warned(w).state).join(", ")
    ),
    check(
      "E2",
      'No warning typed is "cannot say", not "no duty"',
      clauseSource("es-2023", "es-da-3"),
      "unknown",
      () => warned().state
    )
  ]
};
var goaLimit = (dry, globe) => clause(
  "in-ga-factories",
  "ga-24-schedule",
  { air: exact(dry), wetBulb: exact(27), ...globe === void 0 ? {} : { globe: exact(globe) } },
  { where: "indoor" }
).margin?.limit ?? Number.NaN;
var goa = (where) => ({ ...clauseSource("in-ga-factories", "ga-24-schedule"), where });
var india = {
  id: "india",
  title: "India: what there is, and what there is not",
  about: "One state's factory table, and two central rules that set no temperature for work in the sun.",
  checks: [
    check(
      "G1",
      "Goa: with a dry bulb of 37 \xB0C the wet bulb allowed is 28.5 \xB0C",
      goa("rule 24 Schedule, page 33"),
      28.5,
      () => goaLimit(37)
    ),
    check(
      "G2",
      "A dry bulb of 34.5 \xB0C, between two rows, takes the higher row",
      goa('rule 24(1), "the higher of these two"'),
      28.5,
      () => goaLimit(34.5)
    ),
    check(
      "G3",
      "A hotter globe replaces the dry bulb: dry 36, globe 41",
      goa("first proviso, page 33"),
      28,
      () => goaLimit(36, 41)
    ),
    check(
      "N1",
      "India's 1998 temperature is for tunnels, with nothing for work in the sun",
      clauseSource("in-1998", "in-1998-165"),
      "no number for work in the sun; 29 \xB0C for tunnels",
      async () => {
        const r = lawOf(await day("patna", "2024-05-30", 13), "in");
        const quote = rule("in-1998").clauses[0]?.quote.text ?? "";
        const tunnels = /twenty-nine degree centigrade/.test(quote) && /tunnelling/.test(quote);
        return `${r.status === "noNumber" ? "no number for work in the sun" : r.status}; ${tunnels ? "29 \xB0C for tunnels" : "not found"}`;
      }
    ),
    check(
      "N2",
      "The 2026 central rules start on 8 May 2026 and give no number",
      { ...clauseSource("in-2026", "in-31-vii"), where: "G.S.R. 345(E), rule 31(vii)" },
      "7 May: 1998 rules, no number; 8 May: 2026 rules, no number",
      async () => (await Promise.all(
        ["2026-05-07", "2026-05-08"].map(async (d) => {
          const r = lawOf(await day("patna", d, 13), "in");
          const rules = r.version === "in-1998" ? "1998 rules" : r.version === "in-2026" ? "2026 rules" : r.version;
          return `${Number(d.slice(8))} May: ${rules}, ${r.status === "noNumber" ? "no number" : r.status}`;
        })
      )).join("; ")
    )
  ]
};
var ILO = {
  title: "ILO, Heat at work: implications for safety and health (MEOSHW/2026)",
  where: "Table 1, page 19",
  url: "https://www.ilo.org/sites/default/files/2026-03/MEOSHW-2026-EN.pdf"
};
function topLine(ruleId, clauseId) {
  const find = (t) => {
    const node = t;
    if (node.op !== void 0) return node;
    return (node.all ?? node.any ?? []).map(find).find(Boolean);
  };
  const c = find(rule(ruleId).clauses.find((x) => x.id === clauseId)?.when);
  return `${c?.op === "gt" ? ">" : "\u2265"} ${c?.value}`;
}
var international = {
  id: "ilo",
  title: "Against an international table",
  about: "The International Labour Organization prints a table of national limits. Where it differs from the law text, this follows the law and shows the difference.",
  checks: [
    check(
      "I1",
      "Our Singapore top line matches the ILO's",
      ILO,
      "\u2265 33",
      () => topLine("sg-2026", "sg-2026-15")
    ),
    {
      ...check(
        "I2",
        "Qatar's operator, against the ILO's",
        ILO,
        "\u2265 32.1",
        () => topLine("qa-2021", "qa-4-9")
      ),
      knownDifference: 'The ILO prints "at least 32.1". The Arabic of Article 4(9) says \u064A\u0632\u064A\u062F \u0639\u0644\u0649, "exceeds", so this tool stops work only above 32.1.'
    },
    {
      ...check("I3", "China's operator, against the ILO's", ILO, "> 40", () => topLine("cn-2012", "cn-8-1")),
      knownDifference: 'The ILO prints "more than 40". Article 24 of the measure says \u4EE5\u4E0A includes the number named, so 40 itself stops work.'
    }
  ]
};
var lawGroups = [
  qatar,
  china,
  singapore,
  korea,
  japan,
  unitedStates,
  spain,
  india,
  international
];

// data/proof/us-thresholds.json
var us_thresholds_default = {
  from: "https://github.com/RaYYeR220/blackglobe",
  commit: "8d1806db0c11bc91e089cc5c99c0fd5d9914571e",
  note: "value and comparison are blackglobe's. rule and clause say which clause here states the same limit.",
  thresholds: [
    { theirs: "ca.3395.shade", value: 80, comparison: "above", metric: "ambientTemperature", rule: "us-ca-2015", clause: "ca-d-1" },
    { theirs: "ca.3395.high-heat", value: 95, comparison: "atOrAbove", metric: "ambientTemperature", rule: "us-ca-2015", clause: "ca-e" },
    { theirs: "wa.296-62-09530.action-level-general", value: 80, comparison: "atOrAbove", metric: "ambientTemperature", rule: "us-wa-2023", clause: "wa-09530" },
    { theirs: "wa.296-62-09547.high-heat-90", value: 90, comparison: "atOrAbove", metric: "ambientTemperature", rule: "us-wa-2023", clause: "wa-t2-90" },
    { theirs: "wa.296-62-09547.high-heat-100", value: 100, comparison: "atOrAbove", metric: "ambientTemperature", rule: "us-wa-2023", clause: "wa-t2-100" },
    { theirs: "or.437-002-0156.shade-and-water", value: 80, comparison: "atOrAbove", metric: "heatIndex", rule: "us-or-2022", clause: "or-4" },
    { theirs: "or.437-002-0156.high-heat", value: 90, comparison: "atOrAbove", metric: "heatIndex", rule: "us-or-2022", clause: "or-t2-90" },
    { theirs: "or.437-002-0156.table1-rest-90", value: 90, comparison: "atOrAbove", metric: "heatIndex", rule: "us-or-2022", clause: "or-t1-90" },
    { theirs: "or.437-002-0156.table2-rest-95", value: 95, comparison: "atOrAbove", metric: "heatIndex", rule: "us-or-2022", clause: "or-t2-95" },
    { theirs: "or.437-002-0156.table2-rest-100", value: 100, comparison: "atOrAbove", metric: "heatIndex", rule: "us-or-2022", clause: "or-t2-100" },
    { theirs: "or.437-002-0156.table2-rest-105", value: 105, comparison: "atOrAbove", metric: "heatIndex", rule: "us-or-2022", clause: "or-t2-105" }
  ]
};

// data/study.json
var study_default = {
  made: "node scripts/study/wbgt-study.mjs pairs.json --write",
  hours: {
    japan: 16368,
    singapore: 18173,
    all: 34541
  },
  stations: {
    japan: 11,
    singapore: 27
  },
  insideBandPercent: {
    japan: 93.4,
    singapore: 92.9,
    japanOnlyOnSingapore: 88.3
  },
  highest: 39.6,
  highestWithBreeze: 34,
  byEstimate: [
    {
      from: 28,
      hours: 4996,
      underRangePercent: {
        japan: 3.2,
        singapore: 5.4
      },
      underWindAndSunBandPercent: {
        japan: 3.5,
        singapore: 5.5
      }
    },
    {
      from: 30,
      hours: 5255,
      underRangePercent: {
        japan: 2.3,
        singapore: 3.3
      },
      underWindAndSunBandPercent: {
        japan: 2.7,
        singapore: 3.3
      }
    },
    {
      from: 32,
      hours: 1273,
      underRangePercent: {
        japan: 1.1,
        singapore: 4.4
      },
      underWindAndSunBandPercent: {
        japan: 2.8,
        singapore: 5.2
      }
    },
    {
      from: 33,
      hours: 465,
      underRangePercent: {
        japan: 0,
        singapore: 1.7
      },
      underWindAndSunBandPercent: {
        japan: 2.1,
        singapore: 5.8
      }
    },
    {
      from: 34,
      hours: 174,
      underRangePercent: {
        japan: 0.9,
        singapore: 0
      },
      underWindAndSunBandPercent: {
        japan: 1.9,
        singapore: 13.2
      }
    },
    {
      from: 35,
      hours: 136,
      underRangePercent: {
        japan: 0,
        singapore: 6.9
      },
      underWindAndSunBandPercent: {
        japan: 28.2,
        singapore: 29.3
      }
    }
  ],
  states: [
    {
      limit: 28,
      applied: 953,
      appliedWrong: 13,
      mayOver: 11346,
      mayOverMet: 8369,
      mayUnder: 5464,
      not: 16778,
      notWrong: 65,
      mayOverMedianGap: 1.1
    },
    {
      limit: 29,
      applied: 0,
      appliedWrong: 0,
      mayOver: 9878,
      mayOverMet: 6637,
      mayUnder: 4020,
      not: 20643,
      notWrong: 64,
      mayOverMedianGap: 1.2
    },
    {
      limit: 30,
      applied: 0,
      appliedWrong: 0,
      mayOver: 7303,
      mayOverMet: 3933,
      mayUnder: 4246,
      not: 22992,
      notWrong: 51,
      mayOverMedianGap: 1.4
    },
    {
      limit: 31,
      applied: 0,
      appliedWrong: 0,
      mayOver: 4464,
      mayOverMet: 1523,
      mayUnder: 4100,
      not: 25977,
      notWrong: 80,
      mayOverMedianGap: 1.7
    },
    {
      limit: 32,
      applied: 0,
      appliedWrong: 0,
      mayOver: 2048,
      mayOverMet: 246,
      mayUnder: 3065,
      not: 29428,
      notWrong: 73,
      mayOverMedianGap: 2.5
    }
  ],
  japanOnlyBands: {
    night: [
      -1.72,
      0.83
    ],
    sunlit: [
      [
        [
          -1.54,
          2.36
        ],
        [
          -0.56,
          4.92
        ],
        [
          0.71,
          6.25
        ],
        [
          1.17,
          6.36
        ]
      ],
      [
        [
          -1.66,
          1.56
        ],
        [
          -1.12,
          3.03
        ],
        [
          -0.55,
          3.75
        ],
        [
          0.06,
          3.74
        ]
      ],
      [
        [
          -1.39,
          1.38
        ],
        [
          -1.29,
          2.41
        ],
        [
          -0.97,
          2.69
        ],
        [
          -0.92,
          2.82
        ]
      ],
      [
        [
          -1.69,
          1.5
        ],
        [
          -1.79,
          2.33
        ],
        [
          -1.33,
          2.44
        ],
        [
          -1.13,
          2.15
        ]
      ]
    ]
  }
};

// raw:/Users/anup/Desktop/open-source/heatclause/data/proof/nws-chart.csv
var nws_chart_default = "rh_percent,air_f,chart_f\n40,80,80\n40,82,81\n40,84,83\n40,86,85\n40,88,88\n40,90,91\n40,92,94\n40,94,97\n40,96,101\n40,98,105\n40,100,109\n40,102,114\n40,104,119\n40,106,124\n40,108,130\n40,110,136\n45,80,80\n45,82,82\n45,84,84\n45,86,87\n45,88,89\n45,90,93\n45,92,96\n45,94,100\n45,96,104\n45,98,109\n45,100,114\n45,102,119\n45,104,124\n45,106,130\n45,108,137\n50,80,81\n50,82,83\n50,84,85\n50,86,88\n50,88,91\n50,90,95\n50,92,99\n50,94,103\n50,96,108\n50,98,113\n50,100,118\n50,102,124\n50,104,131\n50,106,137\n55,80,81\n55,82,84\n55,84,86\n55,86,89\n55,88,93\n55,90,97\n55,92,101\n55,94,106\n55,96,112\n55,98,117\n55,100,124\n55,102,130\n55,104,137\n60,80,82\n60,82,84\n60,84,88\n60,86,91\n60,88,95\n60,90,100\n60,92,105\n60,94,110\n60,96,116\n60,98,123\n60,100,129\n60,102,137\n65,80,82\n65,82,85\n65,84,89\n65,86,93\n65,88,98\n65,90,103\n65,92,108\n65,94,114\n65,96,121\n65,98,128\n65,100,136\n70,80,83\n70,82,86\n70,84,90\n70,86,95\n70,88,100\n70,90,105\n70,92,112\n70,94,119\n70,96,126\n70,98,134\n75,80,84\n75,82,88\n75,84,92\n75,86,97\n75,88,103\n75,90,109\n75,92,116\n75,94,124\n75,96,132\n80,80,84\n80,82,89\n80,84,94\n80,86,100\n80,88,106\n80,90,113\n80,92,121\n80,94,129\n85,80,85\n85,82,90\n85,84,96\n85,86,102\n85,88,110\n85,90,117\n85,92,126\n85,94,135\n90,80,86\n90,82,91\n90,84,98\n90,86,105\n90,88,113\n90,90,122\n90,92,131\n95,80,86\n95,82,93\n95,84,100\n95,86,108\n95,88,117\n95,90,127\n100,80,87\n100,82,95\n100,84,103\n100,86,112\n100,88,121\n100,90,132\n";

// raw:/Users/anup/Desktop/open-source/heatclause/data/proof/reference-wbgt.csv
var reference_wbgt_default = "set,year,month,day,hour_utc,lat,lon,solar_w_m2,pressure_hpa,air_c,rh_percent,wind10_m_s,status,globe_c,natural_wet_bulb_c,wbgt_c\npatna,2024,5,29,19,25.5941,85.1376,0,990,32.2,71,4.11,0,31.8616,27.6067,28.917\npatna,2024,5,29,20,25.5941,85.1376,0,990,31.8,73,3.01,0,31.4259,27.5893,28.7777\npatna,2024,5,29,21,25.5941,85.1376,0,989.6,31.5,74,3.01,0,31.1235,27.4789,28.6099\npatna,2024,5,29,22,25.5941,85.1376,0,990,30.8,77,3.08,0,30.4307,27.3177,28.2885\npatna,2024,5,29,23,25.5941,85.1376,0,991,30.4,78,2.28,0,29.9239,27.1161,28.006\npatna,2024,5,30,0,25.5941,85.1376,8,991.2,30.3,79,3.58,0,30.1158,27.1892,28.0856\npatna,2024,5,30,1,25.5941,85.1376,102,991.5,32.2,76,4.32,0,34.2282,28.7295,30.1763\npatna,2024,5,30,2,25.5941,85.1376,274,992.3,33.6,75,5.01,0,38.7177,30.1591,32.2149\npatna,2024,5,30,3,25.5941,85.1376,456,992.5,34.9,71,6.36,0,41.8927,30.7715,33.4086\npatna,2024,5,30,4,25.5941,85.1376,638,992.7,35.6,64,6.82,0,44.2209,30.2104,33.5515\npatna,2024,5,30,5,25.5941,85.1376,772,992.8,36.8,54,6.04,0,47.0147,29.3761,33.6462\npatna,2024,5,30,6,25.5941,85.1376,861,992.3,38.3,49,5.22,0,49.5242,29.5587,34.426\npatna,2024,5,30,7,25.5941,85.1376,879,991.4,39.5,46,4.7,0,51.1143,29.8326,35.0557\npatna,2024,5,30,8,25.5941,85.1376,833,990.5,40.1,44,3.91,0,52.1186,29.9669,35.4105\npatna,2024,5,30,9,25.5941,85.1376,727,989.8,40.5,41,3.2,0,52.2734,29.6398,35.2526\npatna,2024,5,30,10,25.5941,85.1376,570,989.1,40.6,40,3.71,0,50.1273,29.233,34.5485\npatna,2024,5,30,11,25.5941,85.1376,371,988.7,40,42,2.93,0,47.4483,29.1685,33.9076\npatna,2024,5,30,12,25.5941,85.1376,185,990.2,36.7,55,6.09,0,39.806,28.8669,31.838\npatna,2024,5,30,13,25.5941,85.1376,24,990.4,35,60,3.64,0,35.1542,28.1483,30.2346\npatna,2024,5,30,14,25.5941,85.1376,0,991.8,33.5,66,4.88,0,33.1831,27.8909,29.5103\npatna,2024,5,30,15,25.5941,85.1376,0,992.4,32.8,73,3.78,0,32.508,28.5089,29.7378\npatna,2024,5,30,16,25.5941,85.1376,0,992.8,33.7,71,4.51,0,33.4408,28.9814,30.3451\npatna,2024,5,30,17,25.5941,85.1376,0,993.5,33,71,6.11,0,32.7483,28.3321,29.6822\npatna,2024,5,30,18,25.5941,85.1376,0,993,31.9,74,5.71,0,31.6259,27.8375,29.0015\nrandom,2021,7,15,13,2.33,174.37,207,705.7,42.2,41,9.55,0,45.2586,29.1082,33.6474\nrandom,2021,12,27,0,-26.54,3.34,229,700.7,36.4,73,8.29,0,40.3108,31.8774,34.0163\nrandom,2017,10,16,15,-1.4,38.92,132,991.5,43.9,90,1.39,0,50.9141,42.6621,44.4363\nrandom,2023,3,22,2,42.52,65.22,689,744.2,33,55,11.95,0,42.6422,25.8369,29.9143\nrandom,2023,3,22,9,12.24,170.09,751,871,35.3,48,9.29,0,46.2157,26.7858,31.5232\nrandom,2023,12,26,0,0.02,-171.96,539,826.2,31.5,58,2.87,0,42.8358,25.9664,29.8937\nrandom,2025,5,11,5,-4.15,101.55,197,993.6,25.2,7,11.8,0,26.3441,9.983,14.7769\nrandom,2026,9,9,17,7.22,54.3,914,738.1,46.4,69,0.28,0,89.9776,46.6529,55.2926\nrandom,2024,4,17,20,33.97,33.37,847,1033.4,23.9,90,0.82,0,55.2043,30.045,34.4624\nrandom,2020,12,19,16,50.44,-18.23,852,876.5,47.2,28,9.08,0,53.591,29.2933,35.9435\nrandom,2023,9,18,16,-49.58,175.98,480,767.3,42.5,7,0.25,0,61.9435,26.8347,35.423\nrandom,2021,8,7,14,-3.62,-68.57,57,964.8,44.6,43,9.36,0,45.289,32.0968,35.9856\nrandom,2026,6,20,16,-40.54,99.59,54,737.3,43.1,46,6.08,0,43.9453,31.2443,34.9701\nrandom,2021,3,14,4,-0.81,-54.58,267,773.7,46.8,61,1.34,0,56.6149,39.5861,43.7133\nrandom,2026,6,14,19,-3.28,26.8,50,936.9,25.9,64,2.41,0,26.3647,20.9731,22.5441\nrandom,2021,11,9,6,48.95,-146.55,88,711.4,48.8,37,1.76,0,51.4824,33.4326,38.5793\nrandom,2025,7,5,17,44.25,69.98,230,913.8,20.5,55,7.18,0,23.5514,15.2843,17.4593\nrandom,2018,8,12,16,32.58,-115,544,734.2,44.7,75,8.46,0,54.1371,40.1608,43.41\nrandom,2024,12,17,14,-28.32,-27.19,320,880,19.9,24,1.11,0,27.933,12.2892,16.179\nrandom,2025,1,19,20,32.1,-104.02,19,736.1,25.2,24,4.5,0,24.0306,11.8567,15.6258\nrandom,2017,5,27,7,9.41,135.14,984,1001,27.1,36,2.11,0,40.8307,19.3549,24.4246\nrandom,2022,8,27,12,29.66,-156.62,545,858.8,39.5,61,0.49,0,63.0998,36.739,42.2873\nrandom,2023,9,12,13,21.14,65.48,616,975.4,39,91,2.32,0,50.831,38.347,40.9091\nrandom,2026,11,28,22,19.9,-156.86,795,779.3,33,88,11.9,0,42.2143,31.6577,33.9033\nrandom,2024,2,8,20,19.43,30.49,538,1021.3,32.6,93,10.85,0,39.711,32.2641,33.787\nrandom,2026,4,21,8,-44.8,42.78,491,830.9,44,94,6.2,0,53.5355,43.3396,45.4448\nrandom,2024,1,6,9,-18.96,-129.6,149,727.9,46.7,82,0.99,0,53.7841,43.8382,46.1136\nrandom,2018,4,14,14,-4.59,-116.1,619,743,49.7,43,0.41,0,77.3635,40.7107,48.9402\nrandom,2024,9,1,12,35.32,45.8,35,777.7,35.8,78,5.91,0,36.4312,32.09,33.3293\nrandom,2017,7,25,15,-43.36,-57.01,548,831.4,32.7,33,3.54,0,43.1537,21.1445,26.7019\nrandom,2024,7,8,4,40.77,54.46,60,721.8,40.9,20,6.98,0,40.9657,20.8296,26.8639\nrandom,2022,8,4,16,1.84,83.7,289,820.4,35,65,0.84,0,46.0928,31.0452,34.4502\nrandom,2021,6,24,10,9.03,-134,609,814.2,17.9,40,3.84,0,30.2807,13.0876,17.0075\nrandom,2016,2,26,17,-15.29,-124.14,463,834.8,20,7,2.03,0,29.5482,8.6335,13.9531\nrandom,2018,10,13,9,54.05,-89.03,450,1025.7,28.9,10,9.04,0,33.9733,13.6938,19.2704\nrandom,2026,7,15,3,26.17,169.68,435,968.6,29.9,78,10.81,0,35.3625,27.2362,29.1279\nrandom,2023,2,16,8,3.25,160.3,742,819.6,46.5,7,2.57,0,53.418,19.7946,29.1898\nrandom,2020,2,13,16,-5.4,-141.91,231,901.3,38.3,35,6.92,0,41.5909,25.1604,29.7604\nrandom,2019,3,25,0,-50.1,80.31,586,820,33.3,38,5.93,0,43.4333,22.9186,28.0597\nrandom,2020,9,19,13,25.93,-174.71,747,871.3,28.1,81,5.47,0,41.8187,27.0878,30.1352\nrandom,2021,10,5,7,7.94,112.06,725,957.5,31.6,8,7.17,0,39.6202,14.3771,21.148\nrandom,2016,1,8,12,52.3,-60.14,37,804.1,34.4,95,6.7,0,35.1433,33.6871,34.0497\nrandom,2019,6,27,11,-16.17,123.22,683,746.8,35.3,43,0.31,0,67.5727,33.1558,40.2536\nrandom,2022,1,8,2,-12.52,137.56,561,952,31.3,73,0.53,0,50.6524,30.9041,34.8933\nrandom,2021,7,7,18,22.55,-76.86,251,964.9,37,63,11.65,0,40.1792,30.7007,33.2264\nrandom,2021,7,10,19,28.14,92.32,953,766.5,32.9,9,10.24,0,45.9723,14.7534,22.8118\nrandom,2020,12,2,19,37.02,25.55,956,860.4,47.5,87,7.75,0,63.4878,45.817,49.5195\nrandom,2022,3,16,3,41.54,127.83,411,724.6,42.4,9,6.73,0,47.9651,17.7272,26.242\nrandom,2022,11,8,4,10.27,-125.7,459,992.8,37.3,59,8.28,0,43.9949,30.5965,33.9465\nrandom,2026,8,6,23,16.99,-125.54,121,812.5,41.7,30,9.51,0,43.0178,25.5018,30.6248\nrandom,2021,7,23,13,-51.48,124.45,840,870.7,31.9,7,6.01,0,45.1388,15.0682,22.7655\nrandom,2017,7,10,13,29.25,-71.82,403,906,39.3,79,0.72,0,53.6141,37.2918,40.7571\nrandom,2018,10,10,23,18.24,142.56,948,875.8,41.9,37,4.31,0,52.6993,28.936,34.9851\nrandom,2025,9,27,1,12.27,-0.55,413,1007.5,31,99,6.31,0,37.8842,31.6197,32.8106\nrandom,2020,2,16,13,33.23,121.73,574,751.1,46.5,99,0.87,0,70.1783,48.1901,52.4187\nrandom,2016,8,3,2,29.53,59.38,532,721.4,16.9,28,5.43,0,22.7909,7.8782,11.7629\nrandom,2021,10,19,6,15.2,-62.23,589,965.6,16.8,9,5.31,0,25.8289,7.9965,12.4433\nrandom,2026,12,27,4,28.12,133.91,798,929.7,38.2,60,8.49,0,48.0132,31.4884,35.4645\nrandom,2017,10,10,3,-24.26,87.6,556,864.8,38.8,93,9.75,0,46.5613,38.0572,39.8323\nrandom,2022,11,16,20,-23.91,-40.38,283,1011.6,17.7,10,9.45,0,21.0273,6.9202,10.8196\nrandom,2024,1,23,13,15.28,-19.54,153,712.7,19.5,64,9.95,0,21.2646,14.9875,16.6942\nrandom,2019,6,25,11,22.01,-116.83,899,817.4,47.6,78,10.2,0,61.3013,43.879,47.7355\nrandom,2017,2,23,12,37.67,3.35,136,853.4,38.6,27,3.61,0,40.582,22.8652,27.982\nrandom,2025,3,13,18,39.78,76.82,141,722.5,45.9,34,1.38,0,50.2064,30.5854,36.0411\nrandom,2025,4,23,12,-15.36,-97.7,74,979.6,30.2,20,4.99,0,30.24,15.6863,20.0484\nrandom,2025,1,14,3,-12.91,-18.94,480,888.8,30,59,8.96,0,36.9059,24.2621,27.3647\nrandom,2026,7,25,18,-36.18,-148.84,792,965.9,43.5,98,3.84,0,52.1258,43.5518,45.2614\nrandom,2018,10,25,1,-40.39,112.79,862,902.6,47.2,85,8.1,0,57.3034,44.7401,47.4988\nrandom,2019,10,2,3,44.6,140.08,878,741.2,16.9,12,11.18,0,25.3868,5.7644,10.8025\nrandom,2022,6,24,17,-48.58,76.22,844,778.4,18.6,63,9.5,0,31.2978,16.0581,19.3602\nrandom,2023,1,23,23,19.6,-157.26,834,881.7,18.8,51,2.82,0,33.1348,15.1284,19.0969\nrandom,2019,1,10,19,43.21,58.99,619,942.2,42.5,99,5.69,0,53.9894,43.0643,45.1929\nrandom,2023,9,27,7,-27.22,83.65,87,1023.8,15,74,9.44,0,15.5752,12.5146,13.3752\nrandom,2026,7,23,21,-21.37,-21.41,374,778.9,28.9,50,2.06,0,39.5538,22.7368,26.7165\nrandom,2018,11,22,3,39.97,109.91,72,881.2,22.2,64,5.08,0,22.821,17.5401,19.0623\nrandom,2026,10,7,20,-14.95,13.24,373,1012.1,20.2,28,10.93,0,24.255,11.539,14.9483\nrandom,2023,6,25,7,1.18,79.64,640,876,41.3,51,4.73,0,51.6329,32.2202,37.0107\nrandom,2016,7,21,7,-38.04,-137.12,706,968.8,30.1,50,0.77,0,56.2081,28.6793,34.3272\nrandom,2023,3,27,20,-12.4,-14.25,128,918.1,17.1,99,5.44,0,18.8907,17.3643,17.6431\nrandom,2018,2,17,21,38.11,-131.87,91,961.4,42.3,81,3.72,0,44.6083,39.0687,40.4998\nrandom,2020,3,20,16,-12.47,-53.46,119,735.6,25.8,59,3.67,0,27.7495,19.8275,22.0092\nrandom,2024,1,14,1,21.32,27.78,263,754.1,41.7,27,6.06,0,45.9091,24.6568,30.6116\nrandom,2020,6,7,23,45.3,-41.42,285,939.6,33,58,6.26,0,37.5354,26.4702,29.3362\nrandom,2023,9,3,22,-27.63,51.34,662,758.4,46.8,85,6.22,0,59.6931,44.5264,47.7871\nrandom,2022,10,20,20,3.87,-8.18,347,831.9,19.6,6,4.1,0,24.7076,7.1801,11.9276\nrandom,2018,11,7,13,30.26,-175.17,147,765.7,15.7,66,6.11,0,17.6105,12.1498,13.5969\nrandom,2023,6,9,21,-54.54,162.3,84,857.5,43.9,8,2.2,0,43.605,19.0006,26.4114\nrandom,2020,12,3,12,-29.14,-66.23,623,938.1,28.7,100,10.16,0,36.703,29.3262,30.739\nrandom,2026,10,3,17,23.78,-128.35,137,777.2,37.7,65,2.86,0,40.9781,31.6038,34.0883\nrandom,2023,7,12,23,17.54,114.5,597,763.2,18.8,24,5.14,0,25.5348,8.9523,13.2536\nrandom,2019,11,9,22,16.66,96.36,53,1002.2,31,17,5.24,0,30.5371,15.4481,20.0211\nrandom,2023,11,21,4,51.59,-81.26,51,939.2,30.9,50,1.47,0,31.4567,22.9474,25.4445\nrandom,2019,9,13,6,47.11,31.13,241,882.4,24,82,7.57,0,28.1627,22.1128,23.5115\nrandom,2025,12,12,20,25.22,92.46,535,1014.6,42.3,97,10.82,0,49.7603,42.2537,43.7597\nrandom,2022,5,6,2,-34.98,61.89,268,961.4,37.8,62,8.84,0,41.6417,31.2815,34.0054\nrandom,2020,6,6,17,21.05,68.9,238,997.4,48.1,65,3.94,0,53.3374,41.2873,44.3786\nrandom,2025,1,7,23,48.64,170.33,812,798.9,15.1,53,5.97,0,23.159,10.8442,13.7328\nrandom,2020,7,7,1,12.8,-175.29,896,970.5,40,38,9.79,0,49.0748,27.7833,33.2633\nrandom,2019,6,8,2,15.51,-121.69,655,817.4,36.3,60,5.19,0,44.9108,29.614,33.342\nrandom,2020,2,16,5,12.65,31.37,2,954,28.3,13,7.3,0,26.8653,12.3274,16.8322\nrandom,2016,3,24,17,44.59,11.14,901,879.9,26.3,85,2.28,0,37.1478,25.4154,27.8503\nrandom,2018,6,1,13,-15.45,-128.56,754,859,30.1,65,10.96,0,40.4847,25.6948,29.0933\nrandom,2022,2,22,13,45.9,-158.1,204,841.9,25.4,73,7.7,0,28.3284,21.9785,23.5906\nrandom,2017,12,6,4,40.9,98.61,742,809.5,22.6,64,2.52,0,35.4447,19.4316,22.9511\nrandom,2025,7,11,23,48.42,-146.67,805,1024.1,35,16,9.12,0,42.9014,18.6429,25.1303\nrandom,2025,4,16,14,-5.59,-148.74,468,857.5,39.7,10,2.99,0,48.6306,19.1995,27.1358\nrandom,2021,6,10,13,-36.55,27.62,523,815.9,23,10,9.65,0,29.3251,8.9259,14.4131\nrandom,2023,4,6,15,-0.5,110.64,604,904.9,20.2,53,7.37,0,29.4118,15.8928,19.0273\nrandom,2024,3,16,23,44.71,-70.38,311,888.7,22.4,13,4.53,0,28.4394,9.7964,14.7853\nrandom,2021,2,19,16,40.63,34.77,326,956.1,24.7,53,5.57,0,29.8519,18.9405,21.6987\nrandom,2016,4,27,7,-17.95,-147.2,398,895,38.6,68,2.21,0,50.0328,34.2851,37.8662\nrandom,2022,11,9,22,19.19,153.03,361,1030.8,27,91,4.11,0,35.2682,26.7047,28.4469\nrandom,2022,10,26,0,27.63,165.35,116,756.9,44.9,91,7.79,0,47.4943,43.35,44.3339\nrandom,2023,5,3,21,-0.43,122.05,439,1025.2,15.2,55,8.04,0,21.0782,11.8249,14.0131\nrandom,2024,11,7,6,34.85,-89.24,287,1000.5,22.2,53,0.69,0,32.3006,19.7559,22.5092\nrandom,2025,2,1,16,28.69,-64.8,866,871.2,47.1,55,8.7,0,57.5974,37.8213,42.7044\nrandom,2024,7,16,5,-42.07,-110.52,996,749.6,36,11,6.37,0,52.857,17.6418,26.5207\nrandom,2016,8,22,20,-4.24,-169.9,847,1019.1,43.8,99,4.39,0,54.9312,44.1817,46.2934\nrandom,2024,6,20,22,5.25,-61.77,917,824.3,33.6,100,7.18,0,41.1076,34.0373,35.4077\nrandom,2023,3,1,16,29.4,-91.29,194,914,17.9,75,10.4,0,20.0838,15.4288,16.6069\nrandom,2022,9,10,7,-40.29,-2.56,497,847.4,25.1,23,11.72,0,29.2277,12.6645,17.2207\nrandom,2020,6,12,2,-17.23,-80.34,93,997.8,18.1,68,6.65,0,18.9053,14.6609,15.8537\nrandom,2017,12,6,13,-43.85,115.48,398,945.4,49.9,36,6.27,0,56.5218,34.6229,40.5303\nrandom,2024,12,5,13,-17.76,114.86,825,707.1,40.1,80,7.19,0,55.189,37.408,41.2334\nrandom,2018,10,14,12,6.04,131.67,210,922.4,37.8,62,5.55,0,41.4741,31.2639,33.9596\nrandom,2019,9,11,20,-23.2,-125.43,735,729.3,21.9,55,3.87,0,34.2333,17.2355,21.1015\nrandom,2023,6,8,2,5.38,99.99,544,948.6,22.4,40,10.32,0,28.9975,14.8695,18.4481\nrandom,2019,3,10,11,-7.65,0.31,477,796.3,28,87,11.52,0,34.3242,26.7332,28.3781\nrandom,2020,7,18,10,19.74,3.32,924,732.6,31.7,89,1.41,0,52.9687,31.8558,36.0628\nrandom,2025,3,19,22,-7.33,-7.79,529,732.3,34.9,61,2.35,0,50.4315,29.9607,34.5488\nrandom,2017,1,17,11,-37.8,-50.27,301,905.2,39.2,86,9.04,0,44.2378,37.1224,38.7532\nrandom,2023,7,19,6,-35.04,23.09,463,1033.2,46.3,95,9.86,0,53.1707,45.7846,47.3133\nrandom,2020,2,26,5,23.26,105.91,195,919.6,23.9,99,0.76,0,30.2939,25.1539,26.0565\nrandom,2024,2,18,23,-30.84,-19.14,290,1005.4,28,61,2.27,0,35.3048,23.8043,26.524\nrandom,2020,12,23,13,-32.29,21.8,478,934.6,31.7,18,11.21,0,36.8845,16.5378,22.1234\nrandom,2025,1,28,9,23.18,-125.27,657,756,22.1,98,4.33,0,36.0517,23.8227,26.0963\nrandom,2016,7,3,1,-0.99,25.55,140,776.4,48,56,3.45,0,51.5837,38.5049,42.0702\nrandom,2025,7,7,4,-1.77,-146.23,625,808.8,35.2,72,4.99,0,42.6431,30.8664,33.6551\nrandom,2020,10,27,21,-0.66,-114.59,176,1018.6,18.5,67,3.39,0,21.2884,15.4322,16.9102\nrandom,2023,2,26,5,36.08,47.77,447,730.7,46.9,73,7.77,0,55.3483,41.6886,44.9417\nrandom,2020,5,28,3,29.21,159.31,497,1028.4,43.2,43,11.27,0,49.0651,31.5962,36.2504\nrandom,2017,1,13,15,-9.8,48.74,69,937.8,22.8,33,6.63,0,23.0128,13.1325,16.0753\nrandom,2016,12,12,15,-23.1,-41.91,611,979.3,28.5,90,7.94,0,36.9191,28.0411,29.8626\nrandom,2026,3,10,4,42.68,-36.45,281,798.2,43.2,12,8.42,0,46.5188,19.7795,27.4694\nrandom,2023,11,27,2,-8.59,-144.42,247,860.7,31.2,68,1.35,0,38.0887,27.2224,29.7934\nrandom,2019,12,22,15,24.33,-60.05,318,966.7,49.2,30,7.11,0,53.8982,31.8615,38.0027\nrandom,2023,7,24,15,35.5,-2.96,240,951.7,47.1,66,11.9,0,50.5214,40.342,43.0537\nrandom,2017,7,18,22,-24.7,-73.65,663,990,29.6,17,5.66,0,35.7582,15.4084,20.8975\nrandom,2022,3,25,11,-16.18,114.84,349,954,36,65,2.9,0,43.8054,30.9553,34.0298\nrandom,2019,12,10,22,21.97,83.91,570,774.2,28.3,54,8.07,0,37.3422,21.9537,25.666\nrandom,2022,11,2,13,7.99,123.53,361,752,22.9,67,2.13,0,33.3337,20.5002,23.3069\nrandom,2017,10,28,0,-27.01,-60.09,701,892.6,20,93,9.1,0,30.2601,20.7473,22.5751\nrandom,2021,1,11,1,41.73,105.68,375,923.4,49.5,44,0.47,0,64.5837,38.2129,44.6158\nrandom,2020,3,16,22,46.66,27.07,196,1007.1,27.7,62,11.19,0,29.8805,22.3897,24.4189\nrandom,2026,11,1,23,47.01,123.25,617,986.6,48,99,2.3,0,65.8516,49.0444,52.3014\nrandom,2024,1,24,19,-36.79,-32.6,584,837,38.6,77,2.19,0,52.9362,35.669,39.4155\nrandom,2019,9,12,15,44,109.69,113,745.5,41.1,24,3.46,0,42.6436,22.9753,28.7214\nrandom,2018,3,24,4,33.34,60.3,229,906,46.3,63,7.91,0,50.8026,38.9092,42.027\nrandom,2019,5,18,14,54.27,15.5,67,785.8,33.9,93,10.63,0,34.9311,32.8761,33.3895\nrandom,2026,2,15,11,-32.24,-138.28,582,866.2,40.3,65,4.42,0,52.0634,34.7855,38.7926\nrandom,2023,1,4,18,-34.11,-29.26,402,764.9,17,53,11.17,0,21.9916,11.9637,14.4729\nrandom,2016,6,9,10,-23.93,0.52,404,711.1,46.2,84,1.64,0,58.7834,43.8227,47.0525\nrandom,2019,12,8,13,12.43,-38.81,758,868.4,28.2,86,11.57,0,36.7496,26.886,28.9901\nrandom,2020,7,15,3,-23.95,146.48,434,888.5,24,9,3.4,0,30.731,10.6944,16.0323\nrandom,2022,7,20,20,2.33,113.55,786,989.1,38,68,6.6,0,50.8335,33.6246,37.5039\nrandom,2017,12,1,16,-18.51,-16.32,733,876,40.3,72,0.36,0,65.8734,38.6472,44.2577\nrandom,2018,5,2,9,41.92,175.43,949,959.2,21.2,71,1.23,0,52.8228,25.4412,30.4934\nrandom,2026,5,20,4,16.57,-94.77,233,818.5,40.7,28,2.73,0,45.46,24.966,30.6382\nrandom,2025,8,24,5,2.9,113.95,743,795.1,45.6,58,9.05,0,55.4016,37.1852,41.67\nrandom,2019,11,28,4,-47.74,108.61,857,783.8,47.6,23,3,0,61.9495,28.281,36.9466\nrandom,2023,6,25,12,23.17,167.79,437,768.3,20.7,94,5.38,0,28.9647,21.211,22.7107\nrandom,2021,11,2,22,-15.12,-59.52,170,930,18.3,70,10.31,0,23.6675,15.4148,17.3538\nrandom,2018,1,26,16,-2.52,-83.32,570,928,18.6,38,6.19,0,26.578,12.3601,15.8277\nrandom,2019,2,13,10,12.83,156.64,642,751.4,16,53,5.99,0,27.5163,12.6668,15.97\nrandom,2017,10,18,4,-28.36,-55.02,630,757.1,30.4,7,0.22,0,58.7406,25.39,32.5611\nrandom,2019,2,21,2,23.8,121.05,741,720.3,31,40,6.26,0,42.5779,20.9843,26.3046\nrandom,2026,1,15,7,-11.11,-63.69,199,709.1,44.7,65,2.1,0,51.3795,38.1292,41.4363\nrandom,2021,8,8,1,-43.18,-14.25,775,804.3,32.2,86,0.28,0,70.4861,38.4444,44.2283\nrandom,2018,11,15,20,-38.99,171.93,305,1010.7,29.2,83,3.71,0,35.2924,27.5382,29.2552\nrandom,2017,12,21,21,-30.86,-25.75,280,1033.1,42.9,11,4.34,0,48.8228,21.1311,28.8463\nrandom,2025,11,28,1,-33.38,-54.09,500,875,44.1,37,7.79,0,51.8127,30.4131,36.0617\nrandom,2022,5,10,23,-16.8,-145,324,843.5,24.8,70,2.83,0,31.7397,21.7851,24.0775\nrandom,2022,2,28,0,-42.93,167.16,219,976.4,23.9,60,6,0,27.0379,19.0182,21.1103\nrandom,2019,12,6,2,31.83,-145.53,927,871.4,16.2,93,4.24,0,24.9759,16.6346,18.2594\nrandom,2018,9,6,20,22.82,-29.86,870,779,41.6,22,4.25,0,49.2847,23.1454,30.2187\nrandom,2021,9,3,15,-44.3,25.05,517,882,32.9,45,4.58,0,41.1107,23.8072,28.1772\nrandom,2019,10,23,10,-47.5,-142.58,996,899.5,44.3,23,0.68,0,80.5941,33.8556,44.2477\nrandom,2021,1,19,10,-35.48,109.63,389,850.7,26.5,78,1.34,0,37.9979,25.1272,27.8386\nrandom,2024,7,18,12,39.64,44.51,141,877.2,40.8,77,5.49,0,43.6461,36.8502,38.6043\nrandom,2019,1,4,7,-52.45,143.55,203,777.7,21,90,2.61,0,25.4807,20.562,21.5895\nrandom,2018,11,17,18,50.18,92.28,957,846.9,30.8,9,3.71,0,49.6464,16.4813,24.5462\nrandom,2017,8,25,16,38.67,52.17,106,871.1,33.2,97,11.1,0,34.718,32.8806,33.28\nrandom,2025,1,15,5,-15.78,88.3,128,738.8,31.1,26,9.62,0,32.179,16.5464,21.1283\nrandom,2024,6,18,16,21.02,88.2,744,988.5,47,86,4.4,0,61.8552,45.3174,48.7932\nrandom,2023,8,10,20,-49.77,104.93,818,1000.3,27.6,75,9.09,0,39.099,25.5812,28.4866\nrandom,2026,6,26,0,35.27,62.88,679,775.8,48.6,17,8.91,0,58.5496,25.7299,34.5808\nrandom,2020,3,28,20,5.26,153.93,339,992.2,36.4,46,6.73,0,41.5176,26.9474,30.8067\nrandom,2018,12,8,17,-31.1,91.2,320,929.7,27.8,25,0.99,0,37.4317,18.6262,23.3047\nrandom,2021,9,1,17,-36.61,-55.26,429,950.6,17.3,19,10.08,0,21.8717,8.071,11.7541\nrandom,2021,6,8,8,-40.07,-136.63,667,787.6,23.8,49,7.97,0,34.3153,17.843,21.7332\nrandom,2021,8,13,2,-7.32,-26.6,657,950.5,20.5,90,2.89,0,35.3068,22.1537,24.6189\nrandom,2026,1,13,0,-7.74,-151.13,878,980.4,32.9,9,3.2,0,45.1692,16.4507,23.8393\nrandom,2021,4,13,22,-19.05,44.74,980,836.3,37.8,100,5.36,0,56.6939,39.1638,42.5334\nrandom,2020,5,5,23,-49.15,44.46,121,943.4,34.4,90,5.23,0,36.6761,33.0726,33.926\nrandom,2019,9,24,1,49.03,33.4,43,832.9,30.3,83,10.53,0,30.7403,27.7575,28.6083\nrandom,2021,4,12,23,16.76,-10.58,207,867.7,16,34,2.23,0,20.2675,9.7001,12.4436\nrandom,2016,5,16,5,8.76,-157.21,332,887.4,40.6,70,6.99,0,46.8794,35.3477,38.1793\nrandom,2025,5,7,13,-44.88,65.24,455,840.5,34,29,11.78,0,39.6138,20.4462,25.6351\nrandom,2024,1,28,5,49.35,56.85,548,828.2,23.2,33,5.88,0,29.8004,13.7498,17.9049\nrandom,2022,4,7,3,-3.19,53.3,886,977.9,39.3,96,1.71,0,62.6156,40.8921,45.0776\nrandom,2019,9,8,12,-39.35,-29.61,406,709.2,43.5,99,10.88,0,50.047,43.5798,44.8652\nrandom,2024,2,12,3,-3.03,-10.84,520,756.6,20.4,92,9.99,0,28.1331,20.4648,21.992\nrandom,2019,7,18,13,13.17,165.43,187,722.9,23.9,26,10.24,0,25.7734,11.7739,15.7864\nrandom,2018,2,28,4,-45.16,118.22,71,830.3,21.6,100,0.38,0,23.8465,22.3009,22.5399\nrandom,2017,11,9,1,-46.17,83.08,809,729.2,18.9,27,11.37,0,25.1754,9.097,13.293\nrandom,2023,11,27,10,18.45,66.78,982,936.9,38.8,6,0.6,0,58.7718,21.1963,30.4718\nrandom,2025,7,1,8,-39.83,63.79,467,883.9,37.9,64,6.77,0,46.225,31.9142,35.3749\nrandom,2024,3,16,8,-40.06,44.46,372,760.3,48.3,33,7.48,0,54.2405,31.6302,37.8192\nrandom,2021,6,18,8,-43.62,-110.8,93,944.9,18.7,59,3.06,0,19.7405,14.1229,15.7042\nrandom,2018,3,6,19,-48.98,-117.32,374,945.3,46.3,87,11.58,0,51.5624,44.1323,45.8351\nrandom,2017,9,10,16,38.34,-90.83,628,780.2,35.8,41,8.65,0,44.1581,24.7445,29.7328\nrandom,2019,11,22,2,-51.78,71.31,293,880.8,46.7,57,11.31,0,51.6411,37.7248,41.4056\nrandom,2022,8,8,14,-25.45,-73.87,350,903.8,29.4,79,10.19,0,34.7191,26.7446,28.6051\nrandom,2017,4,4,11,43.84,-52.95,429,731.3,22.9,33,1.91,0,34.5879,14.3339,19.2413\nrandom,2017,2,7,9,-18.9,175.88,874,1026,47.2,67,8.14,0,60.3729,41.4358,45.7997\nrandom,2024,1,27,3,-25.9,141.42,978,855.8,21.8,70,0.91,0,45.7766,21.9777,26.7197\nrandom,2023,2,9,11,15.07,153.67,41,908.7,40.6,73,9.95,0,41.314,35.6972,37.3108\nrandom,2018,12,24,7,-38.19,110.51,542,788.8,22.2,12,9.96,0,28.5087,9.0457,14.2537\nrandom,2023,11,26,13,-52.76,61.64,159,942.7,31.3,38,10.33,0,32.9038,20.5509,24.0964\nrandom,2016,10,2,3,-30.17,72.79,238,751.7,24.1,40,2.29,0,29.5928,15.8141,19.3984\nrandom,2022,5,13,19,-35.06,-105.34,245,844.3,48.4,13,8.32,0,51.2327,23.3266,31.4152\nrandom,2021,2,24,15,34.47,9.74,484,878.2,37.7,63,1.69,0,50.7496,32.2954,36.5267\nrandom,2019,9,28,21,-14.86,157.99,314,804.2,35.6,55,4.89,0,43.5553,27.9087,31.8072\nrandom,2022,2,20,23,-12.4,-75.77,103,973.8,46.4,59,11.23,0,48.0317,37.9318,40.7986\nrandom,2019,12,27,23,-0.84,-122.28,742,805.3,39.1,55,10.97,0,47.8456,30.8143,35.0491\nrandom,2020,7,16,7,33.75,39.25,726,887,27.5,48,10.25,0,35.4968,20.0974,23.9175\nrandom,2017,3,9,8,10.09,160.87,570,930.8,46.6,66,2.95,0,59.9266,40.7967,45.203\nrandom,2019,5,6,20,-53.67,-10.88,377,716,19.9,42,2.18,0,30.3453,14.5185,18.222\nrandom,2024,12,26,2,-46.32,66.81,609,757.6,42.8,88,0.33,0,65.7966,42.6892,47.3217\nrandom,2022,6,4,2,16.58,2.17,971,788.5,24,63,4.67,0,43.5071,21.7809,26.348\nrandom,2023,12,11,21,11.25,28.71,764,932.6,27.6,84,10.15,0,38.2029,26.6149,29.031\nrandom,2025,5,10,9,22.71,-57.94,933,802.5,16.8,54,7.32,0,32.2264,14.2359,18.0904\nrandom,2024,9,17,20,-20.88,-60.12,238,903.4,38.6,19,9.39,0,41.1881,20.4113,26.3855\nrandom,2017,7,6,13,-14.58,-157.79,768,759.4,25.2,41,2.2,0,47.477,20.7066,26.51\nrandom,2018,2,26,15,11.99,-161.16,784,817.3,18.3,81,9.98,0,29.7013,17.8793,20.2857\nrandom,2023,6,4,1,-6.62,-25.5,727,803.8,44.8,96,3,0,62.8349,45.1529,48.654\nrandom,2026,12,7,21,-22.44,92.17,966,817.2,29.8,85,8.06,0,45.4968,29.172,32.4997\nrandom,2021,7,18,13,-12.28,146.62,306,929.6,30.7,36,9.81,0,34.4255,19.9544,23.9232\nrandom,2017,12,7,0,-4.82,126.83,47,728.9,40.5,6,11.07,0,39.5583,14.2937,21.9672\nrandom,2024,1,28,23,43.05,42.78,779,826.8,47.1,19,4.58,0,61.7078,26.9462,35.9139\nrandom,2025,2,16,6,-27.16,-166.71,728,865.3,17.5,38,5.36,0,24.004,10.629,13.9911\nrandom,2026,8,27,22,-7.57,-158.5,756,988,42.3,74,8.31,0,51.6332,38.0795,41.2123\nrandom,2016,3,21,5,32.19,-71.59,50,864.7,16.6,18,2.73,0,15.6419,6.0812,9.0452\nrandom,2017,4,13,6,-29.75,-114.33,591,709.8,34.1,31,6.68,0,44.2815,21.1649,27.0817\nrandom,2022,1,17,2,-38.18,-143.18,395,796.5,33.4,56,6.68,0,39.814,26.235,29.6673\nrandom,2025,5,18,21,9.34,46.07,761,958.6,24.4,43,7.14,0,36.0039,18.2048,22.3841\nrandom,2023,3,10,3,2.13,-142.37,305,851.6,21.4,11,7.99,0,26.7129,8.4559,13.4017\nrandom,2020,12,20,18,20.49,51.93,739,823.6,36.4,67,10.39,0,47.1511,31.4437,35.0808\nrandom,2025,11,5,6,21.9,176.57,751,855.6,49,14,10.85,0,53.4104,24.1141,32.4619\nrandom,2017,9,20,17,-45.29,-127.58,945,859,46.1,93,11.69,0,53.6862,45.084,46.9061\nrandom,2025,4,2,9,-34.84,101.99,194,964,43.8,88,1.75,0,49.6067,42.1494,43.8059\nrandom,2020,6,26,5,3.82,-28.04,629,727.7,30.2,46,4.81,0,42.7237,22.3841,27.2336\nrandom,2020,3,10,7,47.37,81.09,238,811.5,42.7,94,10.91,0,46.5605,41.8291,42.8625\nrandom,2017,9,14,20,3.73,118.27,538,723.9,24.7,53,7.76,0,33.4947,18.7214,22.2739\nrandom,2022,1,17,19,-28.71,131.02,539,949,49.3,62,7.14,0,58.3289,41.7337,45.8094\nrandom,2024,4,7,4,-18.77,-63.02,654,721.4,32.3,84,8.57,0,43.2254,30.6713,33.345\nrandom,2016,6,22,13,54.74,145.64,927,745,25.2,80,0.51,0,66.4007,31.851,38.0958\nrandom,2018,7,9,16,-1.77,102.24,488,881.9,41.7,16,11.58,0,47.4566,21.4425,28.6711\nrandom,2018,1,17,2,-16.39,-155.8,945,1016.8,27.9,64,2.09,0,44.5376,24.8596,29.0993\nrandom,2019,4,24,7,1.99,-23.14,221,1028.9,44.7,98,9.21,0,48.3576,44.5639,45.3362\nrandom,2018,8,6,23,44.83,-13.7,371,827.9,43,91,2.64,0,52.8823,42.0865,44.337\nrandom,2022,12,8,16,25.42,-169.76,659,785.6,41.3,70,0.9,0,66.6423,38.9423,44.718\nrandom,2016,11,8,13,-37.71,-174.38,204,930.8,31.9,19,2.26,0,35.7248,17.5494,22.6196\nrandom,2020,5,4,15,31.47,173.08,397,812.3,27.8,72,6.55,0,34.5415,24.4412,26.7971\nrandom,2018,10,15,18,-23.38,-149.69,256,758.8,47.1,41,10.79,0,50.8702,33.1913,38.118\nrandom,2022,3,24,4,20.94,81.37,982,807.8,39.7,35,5.75,0,50.838,26.4268,32.6364\nrandom,2022,10,9,21,-36.66,-105.68,310,918.2,44.6,10,5.42,0,48.6818,20.8186,28.7694\nrandom,2022,9,8,2,26.41,-127.12,158,963.8,18.4,15,3.58,0,20.477,7.9241,11.4823\nrandom,2021,9,2,3,-4.45,-93.67,41,943.1,48.7,54,6.71,0,49.6536,38.5879,41.8122\nrandom,2016,12,18,23,16.89,-106.9,667,778.9,20.9,90,3.1,0,33.9305,21.2284,23.736\nrandom,2016,3,7,5,23.48,-117.32,877,836.2,16.9,88,4.17,0,35.045,18.9924,21.9937\nrandom,2017,12,27,10,32.28,162.1,461,978.8,31.8,70,3.65,0,41.1466,28.3934,31.2847\nrandom,2019,1,20,1,-13.43,137.83,986,890.1,48,35,9.59,0,58.2333,32.6389,39.2939\nrandom,2022,10,8,18,43.28,-35.1,826,851.4,36.1,70,6.22,0,45.5268,31.5369,34.7912\nrandom,2020,5,25,19,-40.01,-137.28,19,813.4,35.5,9,5.74,0,34.007,14.0416,20.1805\nrandom,2021,12,4,2,-15.39,81.79,641,727.9,19.4,34,5.05,0,29.3386,11.4463,15.8201\nrandom,2020,7,4,4,-30.62,-105.89,260,768.1,33.7,10,8.28,0,36.4907,13.786,20.3184\nrandom,2020,2,9,10,38.61,-174.7,138,981.1,15.7,53,10.78,0,16.8224,10.7966,12.4921\nrandom,2022,2,15,17,12.1,-6.12,974,974.6,33,49,0.3,0,57.0564,29.3673,35.2684\nrandom,2026,8,5,20,23.96,75.06,860,947.4,28.4,37,10.24,0,39.782,19.7591,24.6278\nrandom,2022,1,13,18,21.16,-176.7,39,752.3,48.3,29,8.67,0,48.5934,29.5845,35.2579\nrandom,2023,8,6,7,42.86,-33.52,388,755.5,36.7,85,5.42,0,44.4969,34.7741,36.9113\nrandom,2017,2,11,20,-22.37,-102.99,31,954.9,34.7,98,11.2,0,35.2051,34.4393,34.6185\nrandom,2023,7,27,7,-38.5,106.26,587,704.4,15.2,71,11.49,0,23.015,12.7606,15.0555\nrandom,2021,7,27,8,-20.58,50.88,766,923.7,38.4,94,6.5,0,49.2378,38.038,40.3142\nrandom,2021,8,14,18,-16.38,-165.76,10,717.5,47.8,90,9.69,0,48.7442,45.8919,46.6531\nrandom,2026,5,17,20,26.38,55.02,545,998.8,20.8,49,9.29,0,27.9286,15.6313,18.6076\nrandom,2017,4,3,18,-30.29,31.97,353,897.4,33.6,69,11.55,0,38.2306,28.892,31.2305\nrandom,2016,10,6,19,-24.9,12.9,3,876.7,27.7,62,5.6,0,27.146,21.8307,23.4806\nrandom,2017,7,14,12,43.74,-165.35,990,719.4,23.4,30,11.07,0,37.5932,14.3298,19.8895\nrandom,2021,1,28,14,19.26,-45.78,103,828.6,31,51,7.63,0,32.18,22.7042,25.4289\nrandom,2017,10,18,3,-19.73,-131.13,257,827.4,23.1,80,11.37,0,28.2678,20.8645,22.5687\nrandom,2022,6,22,1,13.58,72.49,541,956.5,34.7,46,4.05,0,45.0747,26.3893,30.9574\nrandom,2023,4,3,19,-13.74,-143.82,722,974.6,19.4,16,5.6,0,28.824,9.797,14.5627\nrandom,2018,3,27,22,19.39,-58.46,119,924.8,28.1,85,6.61,0,32.1791,26.3402,27.6839\nrandom,2019,3,3,1,28.68,-159,966,751.3,41.6,100,6.01,0,55.2443,42.1675,44.7261\nrandom,2018,10,18,23,38.79,126.05,684,764.9,44.8,87,3.21,0,55.4363,42.8155,45.5381\nrandom,2021,11,14,9,19.84,141.46,704,841.3,36.3,72,7.99,0,47.6637,32.4371,35.8687\nrandom,2020,3,23,5,-20.8,-99.25,421,895.4,24.3,42,5.5,0,31.2256,16.9888,20.5673\nrandom,2023,5,20,0,-37.39,178.47,187,971.4,43.9,96,9.2,0,47.0992,43.3829,44.1778\nrandom,2016,9,15,21,-36.96,160.41,898,710,37.5,19,3.43,0,46.7967,19.4061,26.6936\nrandom,2022,11,14,6,-14.5,50.65,159,838.2,19,68,5.72,0,21.2163,15.495,16.9898\nrandom,2018,2,20,2,24.91,111.96,617,748.9,40.1,92,4.26,0,53.0162,39.3434,42.1536\nrandom,2026,11,10,12,38.48,13.07,840,825.4,33.8,40,11.89,0,41.8641,23.0038,27.8555\nrandom,2026,3,6,16,52.72,-63.55,220,730.2,43.7,87,0.25,0,55.6078,42.8394,45.4792\nrandom,2022,4,7,20,52.96,13.53,956,748.3,21.4,71,0.25,0,70.1137,32.8979,39.1913\nrandom,2023,12,20,16,37.28,82.28,291,921.2,31.8,12,4.93,0,35.6937,15.0224,20.8344\nrandom,2022,7,26,11,-1.61,175.95,439,1026.5,23.9,39,7.49,0,29.8904,16.3987,19.8472\nrandom,2023,3,10,19,-2.41,75.7,126,794.6,43.8,39,9.67,0,45.4741,29.9149,34.4152\nrandom,2022,8,16,1,-17.56,-114.84,425,818.8,43.4,23,9.57,0,49.5069,24.5673,31.4385\nrandom,2017,4,4,15,5.05,175.2,326,1007.6,39.3,57,1.45,0,49.3915,32.9997,36.9081\nrandom,2022,4,17,23,-33.11,113.77,381,827.3,16.6,60,6.77,0,22.5457,13.0991,15.3385\nrandom,2018,5,8,6,-31.27,113.96,760,829.3,47.5,67,0.51,0,72.0987,42.8534,49.1671\nrandom,2020,9,10,5,-25.01,-102.56,948,755.1,39.6,18,4.01,0,58.9729,22.6046,31.5778\nrandom,2022,11,7,12,14.98,-142.56,897,923.7,43.9,9,8.62,0,56.0417,21.1238,30.385\nrandom,2026,3,2,23,44.6,-6.62,161,994.4,20.8,47,4.06,0,23.0054,14.5444,16.8622\nrandom,2026,10,24,12,-42.16,-84.12,703,818,43.7,21,4.51,0,51.4388,24.3191,31.6811\nrandom,2020,1,5,6,2.37,106.26,411,1005.6,46,43,9.59,0,51.5047,33.7436,38.5214\nrandom,2021,3,12,19,-20.14,75.74,938,928.7,49.7,70,6.74,0,65.6475,44.3606,49.152\nrandom,2022,10,19,15,13.17,-177.33,727,883.4,17.4,69,0.53,0,48.667,24.1718,28.3936\nrandom,2026,10,19,4,-11.87,-164.65,706,903.8,39.5,41,4.92,0,48.575,28.0999,33.3349\nrandom,2018,11,23,1,34.6,51.55,891,866.2,31.1,94,2.67,0,52.8194,32.784,36.6227\nrandom,2016,5,17,14,3.43,-176.51,120,716.1,35,94,0.25,0,41.9674,35.4549,36.7119\nrandom,2023,1,1,21,43.78,34.47,460,770.8,47.7,11,4.99,0,55.4076,22.2751,31.4441\nrandom,2016,2,17,10,-35.72,108.59,59,734.9,33.8,44,9.66,0,34.2006,23.0397,26.3479\nrandom,2026,10,17,12,-18.95,79.07,188,749.8,30.4,95,1.21,0,37.3576,30.4775,31.8458\nrandom,2025,7,11,21,-1.31,-41.36,648,875.2,26.3,24,2.06,0,34.9098,15.0317,20.1341\nrandom,2018,9,23,8,28.51,-163.94,530,913,39.2,16,5.85,0,47.3998,20.8727,28.0108\nrandom,2020,11,27,18,46.77,55.96,510,725.8,21.7,85,10.37,0,29.2725,20.7158,22.5256\nrandom,2022,11,16,19,-51.73,134.12,49,971.8,46.7,69,6.02,0,47.9631,40.5795,42.6682\nrandom,2019,4,18,10,-46.75,-142.25,416,728.4,28.3,70,6.08,0,35.9192,24.5164,27.1753\nrandom,2020,7,12,16,21.75,98.49,587,953.2,15.5,14,5.76,0,24.4546,7.7879,11.8925\nrandom,2017,12,14,17,43.25,-93.79,918,961.6,33,51,3.32,0,43.5527,25.7089,30.0068\nrandom,2020,2,23,1,15.47,161.08,208,880.1,15.7,47,2.55,0,19.442,10.7301,12.9695\nrandom,2025,3,12,15,-46.46,146.54,317,706.7,43.9,10,1.67,0,51.7443,20.5934,29.1542\nrandom,2023,12,17,20,16.07,106.96,46,1027.8,43.4,47,0.55,0,44.9937,33.192,36.5731\nrandom,2022,3,4,9,-33.09,-87.75,47,918.5,39.4,92,3.32,0,40.8359,38.188,38.8388\nrandom,2016,10,25,13,-34.28,-112.13,594,896.7,34.1,39,1.03,0,54.3868,27.4644,33.5124\nrandom,2018,4,1,15,-13.7,135.01,763,755.8,41.5,18,3.91,0,57.0315,23.1135,31.7357\nrandom,2019,9,5,0,54.74,137.53,435,990.2,19.1,71,11.53,0,24.492,16.4535,18.3258\nrandom,2026,11,12,18,-20.21,109.28,192,920.1,29.5,87,8.63,0,32.2503,27.9269,28.9489\nrandom,2020,11,14,8,-11.06,160.39,316,747.7,47.4,46,1.15,0,58.9206,36.4595,42.0458\nrandom,2022,1,5,18,4.22,154.37,696,757,15.6,73,5.87,0,28.4315,14.9776,17.7306\nrandom,2018,10,6,7,-49.76,76.58,541,947.8,31.6,51,11.66,0,37.6427,23.9524,27.4552\nrandom,2025,2,4,16,-54.04,-140.86,537,966.7,34.5,83,7.22,0,41.9285,32.3104,34.453\nrandom,2023,3,16,0,-10.34,-153.12,283,972.5,20.2,30,6.52,0,23.8451,11.7247,14.9963\nrandom,2026,4,11,1,-0.72,108.76,662,988.9,15.7,93,9.87,0,22.9605,15.9822,17.3496\nrandom,2022,12,23,19,-4.08,141.07,351,701,21.3,6,2.04,0,29.2899,8.6312,14.0298\nrandom,2024,10,24,19,-52.68,-5.13,437,702.1,36.5,55,11.66,0,42.4409,28.106,31.8124\nrandom,2025,5,24,3,0.56,-35.69,577,818.9,43.9,55,4.6,0,55.5908,35.4534,40.3256\nrandom,2025,9,17,9,-34.61,-35.87,713,739.9,26.1,9,2.47,0,33.4342,10.2288,16.457\nrandom,2022,1,25,17,15.34,-176.85,4,778,50,25,2.55,0,49.4232,29.4208,35.4792\nrandom,2025,11,15,3,-47.82,86.32,35,1016.3,49.7,17,6.84,0,49.4794,26.6603,33.5281\nrandom,2019,1,27,9,49.97,-82.13,930,789.2,25.4,82,7.77,0,40.8444,24.7782,28.0536\nrandom,2018,11,13,10,-10.77,110.27,212,971.8,45.2,64,0.65,0,55.2571,39.2172,43.0235\nrandom,2023,10,21,15,-48.76,-135.93,257,811.7,21.3,57,6.52,0,27.8679,16.1612,19.0164\nrandom,2017,5,15,5,44.23,-94.25,881,827.4,43.7,19,4.05,0,61.0466,25.4421,34.3888\nrandom,2016,9,11,6,-50.93,-167.65,915,766.7,39.4,62,6.47,0,55.9863,33.4689,38.5655\nrandom,2019,8,2,19,-34.48,-20.68,822,936.5,19.5,28,4.52,0,25.3931,10.7965,14.5862\nrandom,2024,8,18,11,53.71,-19.9,180,800.7,48,10,11.56,0,49.4436,20.9493,29.3533\nrandom,2026,10,2,6,7.15,-58.63,490,764.8,15.9,65,8.98,0,23.1778,13.1448,15.4269\nrandom,2024,2,24,7,42.23,131.87,712,814.1,22.4,53,6.75,0,31.4083,16.8493,20.3162\nrandom,2023,10,14,11,0.92,-162.38,234,842,31.6,29,1.69,0,37.4779,19.912,24.594\nrandom,2026,11,1,1,-35.32,-169.74,86,831.8,40.4,13,5.13,0,40.5853,18.6221,25.1925\nrandom,2020,8,5,16,-52.65,-165.48,999,767.1,41.8,14,8.74,0,56.7493,21.2375,30.3961\nrandom,2022,2,8,21,31.06,-4.48,564,765.9,17.4,95,8.9,0,26.1622,18.1976,19.7108\nrandom,2023,10,6,15,-42.36,17.47,419,975,32.3,42,6.09,0,39.2244,22.9221,27.1204\nrandom,2017,10,17,23,-16.89,65.62,910,954.5,45,89,11.11,0,57.5734,43.6996,46.6044\nrandom,2017,4,19,15,35.21,149.79,351,799.8,30.9,8,3.65,0,36.5627,13.0621,19.546\nrandom,2026,1,27,1,50.63,-13.72,269,849.7,46.8,92,11.25,0,51.1626,45.4971,46.7605\nrandom,2025,2,16,3,26.02,178.54,470,831.8,22.2,17,10.93,0,27.3822,10.039,14.7238\nrandom,2026,3,10,21,12.95,30.97,533,972.2,31.8,12,11.21,0,37.7387,15.4354,21.5325\nrandom,2026,6,8,21,2.27,88.5,669,921.9,49.1,31,6.09,0,60.3111,32.6915,39.8563\nrandom,2021,9,20,6,-46.42,-79.91,332,965.6,35.9,62,7.69,0,40.894,29.7801,32.6148\nrandom,2016,1,6,8,-47.94,-153.6,311,892.6,25.3,13,9.66,0,28.5847,11.1787,16.072\nrandom,2022,1,5,5,-26.43,-122.38,786,1003.3,45.1,46,6.52,0,57.7878,34.6218,40.3028\nrandom,2022,3,5,17,49.69,-44.1,755,1028.5,45.7,41,2.64,0,58.7445,33.7716,39.959\nrandom,2019,3,14,11,45.29,-42.79,625,1025.1,38.6,82,9.99,0,45.1388,35.9413,38.0466\nrandom,2023,9,25,3,-35.72,133.14,834,708.7,43.4,92,5.9,0,56.2429,42.4471,45.3016\nrandom,2023,1,12,15,-20.6,-100.8,111,733.6,29.1,73,3.78,0,31.1961,25.1453,26.7509\nrandom,2019,10,28,18,10.53,97.62,874,1019.4,34.8,78,8.25,0,47.6891,32.5752,35.8204\nrandom,2024,5,2,5,51.13,99.7,675,817,47.3,72,10.49,0,55.9631,41.9527,45.2895\nrandom,2019,8,27,0,-19.11,-167.63,255,794.9,15.7,51,6.99,0,19.2656,10.6406,12.8716\nrandom,2024,4,1,16,53.58,16.04,118,726.8,16.3,43,8.66,0,17.3058,9.1876,11.5225\nrandom,2019,12,5,13,16.06,-75.39,257,886,43.5,44,2.21,0,52.5289,32.1998,37.3956\nrandom,2025,9,11,5,53.84,170.34,923,965.5,44,24,4.47,0,52.8328,26.5269,33.5354\nrandom,2023,10,13,1,-23.52,-65.44,735,825.6,24.3,19,10.51,0,34.0128,12.6681,18.1003\nrandom,2018,12,18,5,47.46,-82.82,526,866.3,42.3,56,5.3,0,52.1574,34.275,38.654\nrandom,2020,6,4,10,3.74,19.12,977,961.5,20,30,10.38,0,28.6762,11.831,16.017\nrandom,2025,12,18,4,16.96,-68.22,588,932.8,45.1,89,5.68,0,56.1064,43.7655,46.3671\n";

// raw:/Users/anup/Desktop/open-source/heatclause/data/proof/singapore-measured-wbgt.csv
var singapore_measured_wbgt_default = "# station,lat,lon\n# S124,1.36777,103.982262\n# S125,1.433789,103.780731\n# S126,1.372566,103.724358\n# S127,1.305738,103.878174\n# S128,1.354825,103.852219\n# S129,1.325746,103.939691\n# S130,1.310524,103.763426\n# S132,1.337859,103.695383\n# S135,1.4084245,103.7808629\n# S137,1.2571,103.698\n# S139,1.263757,103.616417\n# S140,1.390524,103.749664\n# S141,1.382564,103.84619\n# S142,1.24950363476734,103.819177652546\n# S143,1.41046864267577,103.904965342662\n# S144,1.286011,103.846988\n# S145,1.3418179,103.833913\n# S146,1.365386,103.692372\n# S147,1.280001,103.8697302\n# S148,1.3715018,103.9642012\n# S149,1.353834,103.938823\n# S150,1.321182,103.819737\n# S151,1.4214527,103.9299001\n# S153,1.344712,103.749077\n# S180,1.3370108,103.7182835\n# S184,1.382559,103.898525\n# S187,1.322505,103.80139\nstation,hour_utc,air_c,rh_percent,pressure_hpa,wind10_m_s,solar_w_m2,measured_wbgt_c\nS124,2026-04-01T00,26.6,88,1009,2.17,54,27\nS124,2026-04-01T01,28.1,79,1010,2.41,265,28.8\nS124,2026-04-01T02,29.4,70,1010,2.29,507,29.8\nS124,2026-04-01T03,30.6,64,1010,2.04,714,30.8\nS124,2026-04-01T04,31.7,58,1010,1.92,892,30.3\nS124,2026-04-01T05,32.2,55,1009,2.11,919,30.7\nS124,2026-04-01T06,32.3,53,1008,2.3,941,29.2\nS124,2026-04-01T07,32,54,1007,2.95,829,29.1\nS124,2026-04-01T08,31.9,54,1006,3.03,672,30.4\nS124,2026-04-01T09,31.7,54,1005,3.15,506,29.7\nS124,2026-04-05T00,27,85,1007,2.15,56,27.4\nS124,2026-04-05T01,28.5,75,1008,0.5,265,29.3\nS124,2026-04-05T02,29.9,69,1008,1.38,507,29.6\nS124,2026-04-05T03,31.3,61,1009,0.62,681,29\nS124,2026-04-05T04,31.8,59,1008,1.52,829,29\nS124,2026-04-05T05,31.6,61,1008,3.19,677,30.2\nS124,2026-04-05T06,31.6,56,1007,3.74,808,29.1\nS124,2026-04-05T07,31.2,54,1006,2.79,730,29.1\nS124,2026-04-05T08,31.4,54,1005,2.4,576,28.7\nS124,2026-04-05T09,30.9,60,1005,2.62,440,28.1\nS124,2026-04-09T00,26.4,89,1010,1.1,54,26.9\nS124,2026-04-09T01,26.1,92,1011,1.71,180,27\nS124,2026-04-09T02,27.6,85,1012,1.6,399,30.4\nS124,2026-04-09T03,28.8,79,1012,1.25,594,27.6\nS124,2026-04-09T04,29.4,74,1011,0.89,702,28\nS124,2026-04-09T05,30.2,71,1010,1.11,820,29.7\nS124,2026-04-09T06,30,76,1010,2.02,852,27.5\nS124,2026-04-09T07,27.4,86,1009,2.2,697,27.8\nS124,2026-04-09T08,28,83,1008,1.61,395,27.9\nS124,2026-04-09T09,28.4,81,1007,1.65,380,28.3\nS124,2026-04-13T00,27.8,91,1009,1.27,68,26.5\nS124,2026-04-13T01,28.8,83,1010,2.23,261,28.7\nS124,2026-04-13T02,29.8,75,1010,3.18,480,28.8\nS124,2026-04-13T03,30.3,72,1010,3.76,678,29\nS124,2026-04-13T04,30.5,71,1010,2.55,759,29.9\nS124,2026-04-13T05,30.8,68,1008,2.53,912,30.6\nS124,2026-04-13T06,30.5,66,1008,3.75,860,29.8\nS124,2026-04-13T07,30.9,68,1006,3.21,800,28.1\nS124,2026-04-13T08,31.1,67,1006,2.89,712,28\nS124,2026-04-13T09,30,68,1006,4.19,446,28.6\nS124,2026-04-17T00,28.6,74,1008,1.78,67,27.4\nS124,2026-04-17T01,29.4,70,1009,1.62,283,28.3\nS124,2026-04-17T02,30.3,67,1009,2.28,499,28.2\nS124,2026-04-17T03,30.8,65,1010,3.16,694,29.8\nS124,2026-04-17T04,31.1,66,1009,3.29,843,29.8\nS124,2026-04-17T05,31,65,1008,2.74,857,28.6\nS124,2026-04-17T06,29.8,68,1008,3.5,845,28.7\nS124,2026-04-17T07,30.5,65,1007,2.33,770,28.7\nS124,2026-04-17T08,30.9,63,1006,1.27,675,28.8\nS124,2026-04-17T09,30.8,61,1005,1.27,456,27.5\nS124,2026-04-21T00,24.8,93,1008,1.38,51,27\nS124,2026-04-21T01,26.5,85,1009,1.05,172,28.3\nS124,2026-04-21T02,27.8,76,1009,0.95,383,30.1\nS124,2026-04-21T03,29.7,69,1009,1.03,620,25.5\nS124,2026-04-21T04,31.1,62,1008,0.11,824,24.4\nS124,2026-04-21T05,31.3,62,1008,1.11,900,25.6\nS124,2026-04-21T06,26.1,87,1008,1.79,759,25.6\nS124,2026-04-21T07,28.1,77,1006,2.62,382,24.7\nS124,2026-04-21T08,28.2,76,1006,2.33,582,24.4\nS124,2026-04-21T09,26.2,81,1006,2.13,94,24\nS124,2026-04-25T00,27.9,88,1008,2.1,74,28.3\nS124,2026-04-25T01,29.2,80,1008,1.66,288,29.3\nS124,2026-04-25T02,30.3,72,1009,2.48,516,30\nS124,2026-04-25T03,30.5,70,1009,2.62,660,30.6\nS124,2026-04-25T04,30.4,69,1009,3.1,734,30\nS124,2026-04-25T05,31.2,67,1008,2.46,823,31.4\nS124,2026-04-25T06,32.2,61,1007,3.55,922,30.6\nS124,2026-04-25T07,31.8,62,1006,3.89,778,30.7\nS124,2026-04-25T08,31.3,65,1005,3.92,666,30.1\nS124,2026-04-25T09,30.2,68,1006,3.15,508,29.8\nS124,2026-04-29T00,27.8,91,1008,1.53,54,27.4\nS124,2026-04-29T01,27.6,84,1009,2.4,273,29.9\nS124,2026-04-29T02,28.8,80,1009,2.25,418,30.5\nS124,2026-04-29T03,30,75,1009,2.48,637,30.9\nS124,2026-04-29T04,30.6,70,1008,2.64,777,30.6\nS124,2026-04-29T05,31.3,67,1008,2.41,930,31\nS124,2026-04-29T06,32.1,60,1007,2.52,889,30.6\nS124,2026-04-29T07,32.4,58,1006,2.31,844,30.7\nS124,2026-04-29T08,32.1,58,1005,2.7,676,28.8\nS124,2026-04-29T09,31.6,58,1004,2.65,486,29.2\nS124,2026-05-03T00,27.1,88,1007,2.13,55,28.6\nS124,2026-05-03T01,28.6,78,1008,1.64,242,29.6\nS124,2026-05-03T02,29.8,72,1009,1.85,437,30.2\nS124,2026-05-03T03,30.6,70,1009,1.57,575,30.4\nS124,2026-05-03T04,31.4,67,1009,1.6,738,31\nS124,2026-05-03T05,31.9,64,1008,2.1,812,27.9\nS124,2026-05-03T06,31.8,60,1007,2.35,701,25.5\nS124,2026-05-03T07,28.1,79,1006,3.65,527,26.8\nS124,2026-05-03T08,27.3,85,1006,0.43,335,26.8\nS124,2026-05-03T09,28.1,79,1005,1.5,279,26.5\nS124,2026-05-07T00,27,92,1007,0.87,52,25.9\nS124,2026-05-07T01,28,87,1008,1,189,28.3\nS124,2026-05-07T02,28.3,82,1008,1.61,335,28.3\nS124,2026-05-07T03,29.1,77,1007,1.57,552,28.6\nS124,2026-05-07T04,29.8,74,1007,2.11,759,29.2\nS124,2026-05-07T05,29.4,77,1007,2.2,745,30.1\nS124,2026-05-07T06,29.9,75,1006,1.51,676,28.2\nS124,2026-05-07T07,28.8,79,1005,2.22,564,30.3\nS124,2026-05-07T08,28.8,78,1004,1.93,378,29.5\nS124,2026-05-07T09,28.9,77,1003,1.51,395,27.5\nS124,2026-05-11T00,27,90,1008,0.85,65,27.8\nS124,2026-05-11T01,28.6,83,1009,0.79,241,29.7\nS124,2026-05-11T02,29.8,75,1009,0,464,30.4\nS124,2026-05-11T03,30.7,68,1009,0.87,647,27.7\nS124,2026-05-11T04,31.1,66,1008,1.45,729,30.2\nS124,2026-05-11T05,31.3,65,1008,2.08,839,26.9\nS124,2026-05-11T06,29.8,71,1007,1.7,748,29.7\nS124,2026-05-11T07,30.5,70,1006,2.59,696,28.5\nS124,2026-05-11T08,30.8,70,1004,2.04,629,27.6\nS124,2026-05-11T09,30.3,71,1004,1.28,385,27.7\nS124,2026-05-15T00,25.6,97,1007,1.42,51,26\nS124,2026-05-15T01,25.4,99,1008,2.58,64,27\nS124,2026-05-15T02,25.5,95,1009,0.96,123,25.7\nS124,2026-05-15T03,25.7,88,1009,1.52,171,24.5\nS124,2026-05-15T04,25.4,95,1009,2,121,24.2\nS124,2026-05-15T05,25.5,95,1008,1.88,116,25.2\nS124,2026-05-15T06,26.3,90,1007,3.59,213,27.1\nS124,2026-05-15T07,27.9,80,1005,3.78,553,28.3\nS124,2026-05-15T08,28.2,77,1005,2.99,454,26.5\nS124,2026-05-15T09,28.5,74,1004,2.76,444,26.9\nS124,2026-05-19T00,27.4,90,1008,0.89,62,28.4\nS124,2026-05-19T01,28.9,82,1008,0.67,241,30.3\nS124,2026-05-19T02,29.8,78,1008,0.86,444,30.2\nS124,2026-05-19T03,30,78,1008,1.38,462,30.5\nS124,2026-05-19T04,29.9,78,1007,1.41,416,30.7\nS124,2026-05-19T05,30.2,76,1007,1.4,504,30.2\nS124,2026-05-19T06,31.2,73,1006,2.3,788,30.4\nS124,2026-05-19T07,30.1,80,1005,0.49,693,29.1\nS124,2026-05-19T08,30,78,1004,1.45,492,29\nS124,2026-05-19T09,30.3,76,1004,0.58,466,26.4\nS124,2026-05-23T00,28.6,83,1010,1.06,65,28.3\nS124,2026-05-23T01,29.6,76,1010,1.71,249,30\nS124,2026-05-23T02,30.1,74,1011,1.82,467,29.3\nS124,2026-05-23T03,30.5,72,1011,1.67,608,30.4\nS124,2026-05-23T04,29.9,73,1010,2.27,707,30.7\nS124,2026-05-23T05,30.3,71,1010,2.71,762,28.6\nS124,2026-05-23T06,28.5,81,1009,4.01,477,26.2\nS124,2026-05-23T07,29.7,77,1008,2.3,681,27\nS124,2026-05-23T08,30,74,1008,1.64,598,28\nS124,2026-05-23T09,30,74,1007,1.35,422,27.9\nS124,2026-05-27T00,26.9,88,1010,1.8,48,26\nS124,2026-05-27T01,28.2,83,1010,1.61,254,29.5\nS124,2026-05-27T02,29.5,76,1011,0.87,465,29.4\nS124,2026-05-27T03,30.2,73,1011,2.09,641,28.8\nS124,2026-05-27T04,30.8,70,1010,1.99,797,30.1\nS124,2026-05-27T05,31.2,68,1010,1.43,681,29.3\nS124,2026-05-27T06,31.3,64,1009,3.71,666,28.3\nS124,2026-05-27T07,32,59,1008,3.29,676,27.9\nS124,2026-05-27T08,31.3,61,1008,3.85,621,28.2\nS124,2026-05-27T09,30.3,69,1007,3.33,422,27.8\nS124,2026-05-31T00,28.5,79,1009,3.31,65,28.2\nS124,2026-05-31T01,29.1,77,1009,2.23,253,29.4\nS124,2026-05-31T02,28.9,79,1010,2.17,454,28.8\nS124,2026-05-31T03,29.3,77,1010,0.81,562,30.9\nS124,2026-05-31T04,30.7,71,1009,1.2,728,30.5\nS124,2026-05-31T05,31.4,68,1008,1.51,837,30.3\nS124,2026-05-31T06,29.9,73,1008,1.3,762,30.8\nS124,2026-05-31T07,30.1,74,1007,2.2,611,27.8\nS124,2026-05-31T08,30.2,72,1007,2.02,605,27.1\nS124,2026-05-31T09,30,72,1007,1.08,389,27.4\nS124,2026-06-04T00,28.8,77,1008,3.09,63,28.7\nS124,2026-06-04T01,29.6,78,1008,3.56,212,28.6\nS124,2026-06-04T02,30,72,1009,4.16,389,29.8\nS124,2026-06-04T03,30.7,69,1009,3.99,518,29.9\nS124,2026-06-04T04,31.8,65,1008,4.27,734,30.4\nS124,2026-06-04T05,32.3,63,1008,3.67,829,30.6\nS124,2026-06-04T06,32.6,60,1007,3.74,788,31.2\nS124,2026-06-04T07,32.8,58,1006,4.63,735,30.5\nS124,2026-06-04T08,32.5,57,1006,3.4,621,30.3\nS124,2026-06-04T09,32.2,59,1006,0.87,416,29.7\nS124,2026-06-08T00,28.1,86,1010,1.69,47,27.6\nS124,2026-06-08T01,29,77,1010,3,155,28.6\nS124,2026-06-08T02,28.4,81,1011,2.72,192,29.8\nS124,2026-06-08T03,28.5,83,1011,2.21,291,30.2\nS124,2026-06-08T04,30,75,1010,1.91,583,30.2\nS124,2026-06-08T05,30.6,69,1009,2.04,682,30.8\nS124,2026-06-08T06,31.2,61,1009,3.6,730,29.7\nS124,2026-06-08T07,28.4,78,1008,1.06,556,30.3\nS124,2026-06-08T08,29.4,72,1008,2.17,455,29\nS124,2026-06-08T09,28.9,73,1008,2.57,322,24.5\nS124,2026-06-12T00,25.7,95,1012,1.58,31,26.3\nS124,2026-06-12T01,25,95,1013,0.52,155,27.7\nS124,2026-06-12T02,25,96,1014,2.71,226,28.9\nS124,2026-06-12T03,25.1,96,1014,2.26,402,29.3\nS124,2026-06-12T04,26,92,1014,1.31,388,23.3\nS124,2026-06-12T05,27.9,79,1013,1.56,605,23.5\nS124,2026-06-12T06,27.3,83,1012,2,701,25\nS124,2026-06-12T07,27.2,80,1011,1.5,245,25.3\nS124,2026-06-12T08,27.8,74,1010,0.64,323,26.9\nS124,2026-06-12T09,28,71,1010,1.62,272,25.6\nS124,2026-06-16T00,25.6,93,1010,1.45,34,26.5\nS124,2026-06-16T01,26.5,91,1011,1.06,132,27.1\nS124,2026-06-16T02,28,81,1011,1.59,352,28.1\nS124,2026-06-16T03,29.3,73,1011,2.13,547,29.1\nS124,2026-06-16T04,29.8,72,1011,3.05,621,29.9\nS124,2026-06-16T05,30.2,70,1010,3.48,723,31\nS124,2026-06-16T06,30.7,63,1010,3.94,763,29.1\nS124,2026-06-16T07,30.5,64,1009,3.9,474,29\nS124,2026-06-16T08,29.9,68,1008,4.37,381,28.1\nS124,2026-06-16T09,29.7,69,1007,3.86,406,28.6\nS124,2026-06-20T00,27.9,81,1010,0.53,43,26.4\nS124,2026-06-20T01,27.9,80,1011,1.45,195,27.8\nS124,2026-06-20T02,29.1,75,1011,1.27,362,31\nS124,2026-06-20T03,28.3,76,1011,2.97,534,28.4\nS124,2026-06-20T04,28.1,78,1011,1.56,433,28.1\nS124,2026-06-20T05,29.4,72,1010,2.42,666,27.5\nS124,2026-06-20T06,30.7,63,1009,3.01,745,30.9\nS124,2026-06-20T07,30.7,63,1008,2.62,744,28.9\nS124,2026-06-20T08,30.8,61,1008,2.25,628,29.1\nS124,2026-06-20T09,30.3,62,1007,2.09,446,28.5\nS124,2026-06-24T00,25,97,1010,0.9,48,25.3\nS124,2026-06-24T01,25.7,97,1010,0.47,60,25.7\nS124,2026-06-24T02,26.9,90,1010,0.72,237,29.4\nS124,2026-06-24T03,28.7,80,1010,1.14,556,29\nS124,2026-06-24T04,29.5,75,1009,1.48,733,27.9\nS124,2026-06-24T05,28.4,80,1009,2.41,712,28.3\nS124,2026-06-24T06,29.7,70,1008,2.59,661,30.1\nS124,2026-06-24T07,28.2,79,1008,2.53,566,27.9\nS124,2026-06-24T08,27.7,82,1007,2.66,422,27.6\nS124,2026-06-24T09,28.1,81,1007,1.24,384,28.4\nS124,2026-06-28T00,27.6,84,1008,0.69,48,28.1\nS124,2026-06-28T01,29,77,1009,1.57,200,28.5\nS124,2026-06-28T02,29.8,72,1009,2.42,421,29\nS124,2026-06-28T03,30.4,69,1009,2.61,590,29.6\nS124,2026-06-28T04,30.9,67,1009,2.3,611,29.7\nS124,2026-06-28T05,31.3,63,1008,2.62,614,29.7\nS124,2026-06-28T06,31.3,63,1008,2.57,591,29.5\nS124,2026-06-28T07,31.6,60,1007,2.72,605,30.2\nS124,2026-06-28T08,31,62,1006,3.74,467,29.8\nS124,2026-06-28T09,30.6,63,1005,4.39,405,29.5\nS124,2026-07-02T00,24.8,96,1008,0.64,41,25\nS124,2026-07-02T01,26,93,1009,0.65,108,25.9\nS124,2026-07-02T02,27.7,84,1009,1.39,335,27.1\nS124,2026-07-02T03,28.6,76,1010,2.41,527,27\nS124,2026-07-02T04,28.9,74,1009,2.93,588,27.1\nS124,2026-07-02T05,29.3,72,1009,3.31,734,27.4\nS124,2026-07-02T06,29,73,1008,3.05,741,28.5\nS124,2026-07-02T07,29.4,70,1008,3.02,546,27.5\nS124,2026-07-02T08,29.6,68,1007,2.68,549,28.2\nS124,2026-07-02T09,29.3,70,1007,2.16,417,27.8\nS124,2026-07-06T00,26,89,1010,0.81,41,26.3\nS124,2026-07-06T01,27,87,1011,1.36,175,27.9\nS124,2026-07-06T02,27.6,81,1011,2.34,275,28.4\nS124,2026-07-06T03,29.1,74,1011,2.3,574,30.1\nS124,2026-07-06T04,29.9,71,1010,3,742,29.9\nS124,2026-07-06T05,30.4,68,1010,3.15,778,29.8\nS124,2026-07-06T06,31.4,64,1009,2.51,780,29.2\nS124,2026-07-06T07,31.2,62,1008,3.1,567,29.5\nS124,2026-07-06T08,30.7,63,1008,2.74,582,29.6\nS124,2026-07-06T09,30.3,64,1008,1.75,422,27.7\nS124,2026-07-10T00,28.3,77,1010,3.29,45,27.1\nS124,2026-07-10T01,29,74,1011,3.69,221,27.6\nS124,2026-07-10T02,27.9,79,1011,2.52,401,29.4\nS124,2026-07-10T03,29.6,68,1011,2.12,549,29.7\nS124,2026-07-10T04,30.9,61,1010,2.66,717,28.6\nS124,2026-07-10T05,31.3,59,1009,2.46,773,29.8\nS124,2026-07-10T06,31.7,58,1008,2.92,850,30.3\nS124,2026-07-10T07,31.7,58,1008,3.18,756,29.3\nS124,2026-07-10T08,31.5,58,1007,3.48,659,30\nS124,2026-07-10T09,31.1,59,1007,3.49,496,27.9\nS124,2026-07-14T00,27.8,79,1009,3.59,42,26.8\nS124,2026-07-14T01,28.2,77,1009,4.59,213,28.2\nS124,2026-07-14T02,29.2,72,1010,4.74,403,28.6\nS124,2026-07-14T03,30.3,66,1010,4.61,578,28.5\nS124,2026-07-14T04,30.7,63,1009,4.45,638,28.8\nS124,2026-07-14T05,31.1,61,1009,4.05,725,28.9\nS124,2026-07-14T06,32.2,56,1008,4.19,781,28.2\nS124,2026-07-14T07,31.7,57,1008,4.54,739,28.6\nS124,2026-07-14T08,31.4,57,1007,4.44,586,27.7\nS124,2026-07-14T09,30.8,59,1007,4.53,413,27.4\nS124,2026-07-18T00,28.1,79,1010,2.55,43,27.1\nS124,2026-07-18T01,28.9,74,1010,2.86,212,28.6\nS124,2026-07-18T02,29.6,70,1010,3.31,382,28.7\nS124,2026-07-18T03,30.2,66,1010,3.17,535,29\nS124,2026-07-18T04,31.1,61,1010,3.22,722,28.6\nS124,2026-07-18T05,31.8,57,1009,3.27,833,29.8\nS124,2026-07-18T06,32.8,53,1008,3.7,859,29.8\nS124,2026-07-18T07,32.4,53,1007,4.18,756,29\nS124,2026-07-18T08,32.3,53,1007,3.68,644,29\nS124,2026-07-18T09,30.7,60,1007,3.12,423,27.3\nS124,2026-07-22T00,28.6,72,1010,2.93,45,26.8\nS124,2026-07-22T01,29.5,67,1011,2.78,207,28\nS124,2026-07-22T02,30.2,63,1012,2.62,432,28.8\nS124,2026-07-22T03,30.7,61,1011,2.28,521,30\nS124,2026-07-22T04,31.2,60,1011,1.49,634,28.2\nS124,2026-07-22T05,30.5,61,1011,2.57,700,23.4\nS124,2026-07-22T06,27.8,75,1011,3.71,587,24.5\nS124,2026-07-22T07,28.1,74,1010,3.83,549,25.1\nS124,2026-07-22T08,28.8,69,1009,3,472,25.6\nS124,2026-07-22T09,28.8,70,1009,2.31,445,26.3\nS124,2026-07-26T00,24.9,95,1008,0.91,37,26\nS124,2026-07-26T01,25.6,93,1009,2.44,145,24.7\nS124,2026-07-26T02,26.1,91,1009,1,202,26.2\nS124,2026-07-26T03,27.4,83,1009,2.25,418,27.1\nS124,2026-07-26T04,28.4,76,1009,3.55,614,26.9\nS124,2026-07-26T05,28.4,79,1008,1.96,583,25.7\nS124,2026-07-26T06,27.1,81,1008,2.92,521,26.4\nS124,2026-07-26T07,28.7,70,1007,3.83,477,26.2\nS124,2026-07-26T08,29,70,1007,3.66,484,28.4\nS124,2026-07-26T09,28.8,72,1006,2.89,416,28.5\nS125,2026-04-01T00,25.2,94,1008,1.21,51,25.5\nS125,2026-04-01T01,27.8,83,1009,1.63,266,27.8\nS125,2026-04-01T02,29.6,70,1009,2.08,491,29.6\nS125,2026-04-01T03,31.1,63,1010,2.04,681,30.4\nS125,2026-04-01T04,32.5,58,1009,2.13,879,30.5\nS125,2026-04-01T05,33.4,55,1008,2.23,925,30.6\nS125,2026-04-01T06,33.6,53,1007,2.23,862,31.2\nS125,2026-04-01T07,33.4,52,1006,2.81,816,30.6\nS125,2026-04-01T08,31.6,57,1005,3.26,726,30.8\nS125,2026-04-01T09,30.6,62,1005,1.36,409,27.2\nS125,2026-04-05T00,25.6,90,1007,1.6,57,26.1\nS125,2026-04-05T01,27.8,81,1007,0.59,275,28\nS125,2026-04-05T02,29.7,71,1008,0.57,503,29.5\nS125,2026-04-05T03,30.9,67,1008,1.15,621,29.2\nS125,2026-04-05T04,32.2,62,1008,1.2,773,28.1\nS125,2026-04-05T05,31.6,61,1007,1.55,395,31.7\nS125,2026-04-05T06,33.9,53,1005,0.87,457,32\nS125,2026-04-05T07,28.4,78,1006,2.9,565,30.8\nS125,2026-04-05T08,30.5,67,1004,0.39,522,27.5\nS125,2026-04-05T09,29.1,73,1004,1.18,355,24.3\nS125,2026-04-09T00,23.8,98,1009,2.49,47,25.2\nS125,2026-04-09T01,25.5,94,1010,0.95,160,26.7\nS125,2026-04-09T02,28.2,81,1011,0.47,461,29.6\nS125,2026-04-09T03,29.8,70,1011,0.25,566,30.2\nS125,2026-04-09T04,31.1,65,1010,0.43,701,30.8\nS125,2026-04-09T05,32,62,1009,0.64,783,30.9\nS125,2026-04-09T06,32.3,62,1008,1.31,890,29.5\nS125,2026-04-09T07,31,67,1007,1.55,787,28.7\nS125,2026-04-09T08,27.3,83,1007,1.57,274,28.6\nS125,2026-04-09T09,28.2,80,1007,1.1,246,28.7\nS125,2026-04-13T00,26.1,98,1008,0.93,66,26.9\nS125,2026-04-13T01,28.5,87,1009,1.45,261,28.5\nS125,2026-04-13T02,30.3,76,1009,2.15,502,30.9\nS125,2026-04-13T03,31.4,70,1009,2.58,712,31\nS125,2026-04-13T04,30.5,70,1009,2.16,741,31.2\nS125,2026-04-13T05,32,66,1008,2.22,879,30.4\nS125,2026-04-13T06,31.7,61,1007,2.47,868,31.7\nS125,2026-04-13T07,32,61,1005,2.2,821,32.4\nS125,2026-04-13T08,30.4,66,1005,1.87,607,28.9\nS125,2026-04-13T09,30.3,69,1005,0.67,332,28\nS125,2026-04-17T00,26.4,92,1007,1.51,62,26.6\nS125,2026-04-17T01,28.4,81,1008,1.15,267,27.7\nS125,2026-04-17T02,30.3,71,1008,1.29,518,29.2\nS125,2026-04-17T03,31.4,68,1009,2.2,702,31.1\nS125,2026-04-17T04,31.2,68,1008,2.5,849,31\nS125,2026-04-17T05,30.7,70,1008,1.12,777,29.2\nS125,2026-04-17T06,29.6,76,1007,1.61,722,25\nS125,2026-04-17T07,30.6,69,1006,2.19,760,27.1\nS125,2026-04-17T08,29.9,70,1005,1.71,660,28.1\nS125,2026-04-17T09,30,70,1004,1,341,26.7\nS125,2026-04-21T00,24,99,1007,0.7,62,26.2\nS125,2026-04-21T01,25.6,94,1008,0.11,153,26.8\nS125,2026-04-21T02,27.5,83,1008,0.65,382,28.9\nS125,2026-04-21T03,29.3,73,1008,1.27,520,29.5\nS125,2026-04-21T04,30.8,69,1008,1.57,777,29.3\nS125,2026-04-21T05,31.9,64,1007,1.47,884,25.3\nS125,2026-04-21T06,26.4,83,1007,2.48,465,26.2\nS125,2026-04-21T07,25.7,90,1006,1.1,160,24.8\nS125,2026-04-21T08,26.7,88,1006,1.11,185,24\nS125,2026-04-21T09,24.9,93,1006,2.02,143,24.2\nS125,2026-04-25T00,26,93,1007,0.92,72,26.7\nS125,2026-04-25T01,28.7,83,1008,0.78,282,28.3\nS125,2026-04-25T02,30.6,72,1008,2.08,519,30.2\nS125,2026-04-25T03,31.5,70,1008,2.31,711,30.3\nS125,2026-04-25T04,30.8,70,1008,3.32,812,31.7\nS125,2026-04-25T05,30.6,72,1007,1.57,691,32.1\nS125,2026-04-25T06,32.7,65,1006,2.27,942,30.4\nS125,2026-04-25T07,31.9,66,1005,3.51,783,31.5\nS125,2026-04-25T08,30.9,69,1004,2.51,591,30.9\nS125,2026-04-25T09,31.1,68,1005,2.71,519,29.7\nS125,2026-04-29T00,26.1,95,1007,1.26,54,26.8\nS125,2026-04-29T01,28.1,82,1008,1.99,263,28.6\nS125,2026-04-29T02,28.8,81,1008,1.51,329,30.5\nS125,2026-04-29T03,30.6,75,1008,1.98,601,31.4\nS125,2026-04-29T04,31.6,69,1007,2.15,716,30.8\nS125,2026-04-29T05,32.5,63,1006,2.24,901,31.6\nS125,2026-04-29T06,33.1,58,1006,2.02,769,32\nS125,2026-04-29T07,32.8,58,1005,1.93,840,31.5\nS125,2026-04-29T08,31.2,65,1004,1.66,606,30.7\nS125,2026-04-29T09,31.4,65,1004,0.1,380,28.1\nS125,2026-05-03T00,25.6,94,1006,1.46,44,26.3\nS125,2026-05-03T01,27.5,88,1007,0.93,236,28.9\nS125,2026-05-03T02,29.5,79,1008,1.1,478,31\nS125,2026-05-03T03,30.9,73,1008,0.85,646,29.6\nS125,2026-05-03T04,31.9,69,1008,1.13,724,30.6\nS125,2026-05-03T05,32.5,66,1007,1.5,782,32.6\nS125,2026-05-03T06,32.6,64,1006,1.53,601,29.7\nS125,2026-05-03T07,27.5,82,1006,3.13,537,25\nS125,2026-05-03T08,26.6,85,1005,0.68,196,24.2\nS125,2026-05-03T09,26.4,88,1004,1.52,152,24.4\nS125,2026-05-07T00,25.2,99,1006,0.74,55,25.6\nS125,2026-05-07T01,26.9,95,1007,0.82,174,28.7\nS125,2026-05-07T02,28.5,86,1007,1.27,361,30.1\nS125,2026-05-07T03,29.5,80,1007,1.47,438,30.1\nS125,2026-05-07T04,30.9,73,1006,1.33,677,29.8\nS125,2026-05-07T05,30.7,71,1006,1.66,764,30.9\nS125,2026-05-07T06,28.8,80,1005,0.76,457,30.9\nS125,2026-05-07T07,29.3,75,1004,0.86,549,30.6\nS125,2026-05-07T08,28.7,79,1003,1.2,306,30.4\nS125,2026-05-07T09,28.8,80,1002,1.4,296,27.8\nS125,2026-05-11T00,25.4,98,1007,0.74,63,27\nS125,2026-05-11T01,28.4,84,1008,0.21,256,29\nS125,2026-05-11T02,30.2,73,1008,0.32,448,31\nS125,2026-05-11T03,31.5,65,1008,0.65,672,31.7\nS125,2026-05-11T04,32.3,65,1008,0.53,800,30.3\nS125,2026-05-11T05,32.6,64,1007,0.56,859,27.3\nS125,2026-05-11T06,30,72,1006,0.92,536,31.7\nS125,2026-05-11T07,30.5,71,1005,1.72,554,31.5\nS125,2026-05-11T08,30.2,71,1004,1.14,489,28.4\nS125,2026-05-11T09,30,73,1003,1.01,324,29.8\nS125,2026-05-15T00,24.4,100,1007,1.25,33,25.8\nS125,2026-05-15T01,24.8,100,1007,0.85,86,26.2\nS125,2026-05-15T02,25.1,99,1008,0.96,140,25.6\nS125,2026-05-15T03,25.4,100,1008,2.4,259,25.5\nS125,2026-05-15T04,25,100,1008,0.82,195,25.3\nS125,2026-05-15T05,24.7,99,1007,0.63,81,25.5\nS125,2026-05-15T06,25.8,95,1006,2.25,133,25.6\nS125,2026-05-15T07,26.9,87,1004,2.78,389,27.8\nS125,2026-05-15T08,28,79,1004,2.29,494,27.9\nS125,2026-05-15T09,28.4,75,1004,2.3,469,26.5\nS125,2026-05-19T00,24.7,98,1007,0.38,53,26.4\nS125,2026-05-19T01,27.9,87,1008,0.25,219,30.1\nS125,2026-05-19T02,29.9,77,1007,0.67,443,30.9\nS125,2026-05-19T03,30.6,74,1007,0.78,446,32.3\nS125,2026-05-19T04,31.1,72,1006,0.56,422,31.3\nS125,2026-05-19T05,31.6,69,1006,0.25,457,32\nS125,2026-05-19T06,31.8,70,1005,1.4,732,33\nS125,2026-05-19T07,27.7,89,1005,0.94,488,31.4\nS125,2026-05-19T08,28.4,87,1004,1.3,421,31.7\nS125,2026-05-19T09,29.3,82,1003,0.73,374,29.5\nS125,2026-05-23T00,25.5,99,1009,0.62,53,27.4\nS125,2026-05-23T01,28.5,90,1010,0.57,208,29.6\nS125,2026-05-23T02,30.3,75,1010,1.21,453,30.2\nS125,2026-05-23T03,31.2,71,1010,1.13,560,31.2\nS125,2026-05-23T04,32.2,66,1009,0.92,701,28.9\nS125,2026-05-23T05,30.5,71,1009,1.92,792,29.9\nS125,2026-05-23T06,28.4,79,1008,1.8,363,25.7\nS125,2026-05-23T07,29.3,78,1008,1,536,25.5\nS125,2026-05-23T08,30.6,72,1007,1.08,650,29.1\nS125,2026-05-23T09,28.3,83,1007,1.87,430,27.5\nS125,2026-05-27T00,25.5,93,1010,1.15,56,25.4\nS125,2026-05-27T01,27.8,86,1010,0.99,245,28.8\nS125,2026-05-27T02,29.7,75,1010,0.86,440,30.3\nS125,2026-05-27T03,31.4,66,1010,1,586,30.6\nS125,2026-05-27T04,32.7,58,1010,1.17,762,31.6\nS125,2026-05-27T05,33.3,54,1009,2.28,770,31.8\nS125,2026-05-27T06,31.2,62,1008,2.67,653,31.7\nS125,2026-05-27T07,32.8,54,1007,1.81,648,31.1\nS125,2026-05-27T08,32.4,55,1007,1.95,536,29.3\nS125,2026-05-27T09,31.2,60,1006,1.84,366,28.4\nS125,2026-05-31T00,27.2,90,1008,1.57,63,27.7\nS125,2026-05-31T01,29.2,78,1008,1.45,246,30.5\nS125,2026-05-31T02,27.6,85,1009,2.4,437,30.8\nS125,2026-05-31T03,29.8,75,1009,1.56,554,30.5\nS125,2026-05-31T04,31.6,68,1008,1.25,706,31.2\nS125,2026-05-31T05,32.5,64,1008,1.79,819,31.8\nS125,2026-05-31T06,31.8,68,1007,1.55,804,28.9\nS125,2026-05-31T07,28.4,81,1007,2.59,575,27.4\nS125,2026-05-31T08,29.7,74,1006,0.78,564,26.8\nS125,2026-05-31T09,29.9,74,1006,1.01,354,26.6\nS125,2026-06-04T00,27.8,89,1007,1.57,61,28.6\nS125,2026-06-04T01,29.3,80,1008,2.31,237,30.1\nS125,2026-06-04T02,29.2,79,1008,3.05,386,31.1\nS125,2026-06-04T03,30.5,72,1008,2.88,496,31.1\nS125,2026-06-04T04,32.1,65,1007,3.14,752,31.3\nS125,2026-06-04T05,32.5,65,1007,3,810,30.3\nS125,2026-06-04T06,32.9,61,1006,3.41,808,31.6\nS125,2026-06-04T07,33,59,1005,3.42,716,31.1\nS125,2026-06-04T08,32.3,58,1005,2.3,619,28.9\nS125,2026-06-04T09,31.6,60,1005,1.32,412,28.4\nS125,2026-06-08T00,26.2,97,1009,0.8,49,26.7\nS125,2026-06-08T01,27.9,89,1010,1.52,146,29.7\nS125,2026-06-08T02,28.9,80,1010,1.9,244,30.6\nS125,2026-06-08T03,27.9,86,1010,2.35,323,31.2\nS125,2026-06-08T04,29,83,1009,1.09,391,30.3\nS125,2026-06-08T05,30.6,76,1008,1.53,657,30.5\nS125,2026-06-08T06,31.2,63,1008,2.85,615,30.5\nS125,2026-06-08T07,29.6,73,1007,2.63,683,29.6\nS125,2026-06-08T08,28.9,77,1008,1.31,410,26.7\nS125,2026-06-08T09,29,77,1007,1,336,25.3\nS125,2026-06-12T00,23.9,99,1012,1.3,40,26.3\nS125,2026-06-12T01,25.1,97,1012,0.7,139,28.7\nS125,2026-06-12T02,24.9,94,1014,1.76,242,29.8\nS125,2026-06-12T03,25.1,94,1013,1.74,256,30.3\nS125,2026-06-12T04,26.7,87,1013,1.6,449,23.2\nS125,2026-06-12T05,29.2,74,1012,2.33,668,23.3\nS125,2026-06-12T06,27.3,83,1012,1.5,758,25.1\nS125,2026-06-12T07,27.4,80,1010,1.52,223,24.3\nS125,2026-06-12T08,27.9,71,1009,1.54,224,24.8\nS125,2026-06-12T09,27.9,72,1009,1.89,154,24.9\nS125,2026-06-16T00,24.6,97,1010,1,40,26.5\nS125,2026-06-16T01,25.6,97,1010,0.16,153,28.3\nS125,2026-06-16T02,27.4,89,1010,1.15,350,29.3\nS125,2026-06-16T03,29.6,74,1010,1.59,522,28.9\nS125,2026-06-16T04,30.8,66,1010,1.92,617,30.7\nS125,2026-06-16T05,31.3,63,1009,2.47,703,31.6\nS125,2026-06-16T06,31.3,60,1009,2.68,753,30\nS125,2026-06-16T07,31.1,60,1008,2.56,499,29.4\nS125,2026-06-16T08,30,67,1007,3.11,326,30.2\nS125,2026-06-16T09,30,66,1006,2.64,396,29.8\nS125,2026-06-20T00,25,97,1010,1.74,40,26.7\nS125,2026-06-20T01,26.1,93,1010,0.74,169,29.3\nS125,2026-06-20T02,27.9,81,1010,1.5,306,28.1\nS125,2026-06-20T03,26.2,87,1011,1.45,430,27\nS125,2026-06-20T04,27.4,82,1010,1.41,364,29\nS125,2026-06-20T05,29,78,1010,1.22,529,25.2\nS125,2026-06-20T06,30.6,65,1008,1.81,679,30.2\nS125,2026-06-20T07,31,64,1007,1.52,714,29.9\nS125,2026-06-20T08,31.1,64,1007,1.35,603,29.5\nS125,2026-06-20T09,30.7,64,1006,1.43,424,29.3\nS125,2026-06-24T00,24,99,1009,1.1,40,23.8\nS125,2026-06-24T01,24.6,99,1009,1.39,64,24.7\nS125,2026-06-24T02,26.1,93,1009,0.34,201,27.6\nS125,2026-06-24T03,29,78,1009,0.65,483,28.7\nS125,2026-06-24T04,30.5,71,1008,1.45,677,31.1\nS125,2026-06-24T05,27.8,82,1008,3.01,760,29.1\nS125,2026-06-24T06,30,76,1007,2,657,25.9\nS125,2026-06-24T07,26.4,86,1007,3.06,570,24.3\nS125,2026-06-24T08,26.2,91,1007,1.22,315,26.3\nS125,2026-06-24T09,27.1,88,1006,1.47,332,26.5\nS125,2026-06-28T00,24.8,98,1008,1.05,44,26.7\nS125,2026-06-28T01,27.5,90,1008,0.58,190,29.2\nS125,2026-06-28T02,30,72,1008,1.43,423,29.6\nS125,2026-06-28T03,31,66,1008,2.02,565,30.2\nS125,2026-06-28T04,31.1,66,1008,1.8,503,31.2\nS125,2026-06-28T05,31.8,63,1007,2.09,674,31.3\nS125,2026-06-28T06,31.4,65,1007,2.36,492,30.6\nS125,2026-06-28T07,32.1,62,1006,2.6,692,31.1\nS125,2026-06-28T08,31.3,64,1005,2.82,409,29.8\nS125,2026-06-28T09,31,64,1004,2.82,422,29.2\nS125,2026-07-02T00,23.7,98,1008,0.85,41,24.1\nS125,2026-07-02T01,24.5,97,1009,0.43,89,25.7\nS125,2026-07-02T02,26.7,87,1009,0.61,273,29.4\nS125,2026-07-02T03,28.8,76,1009,1.25,460,28.5\nS125,2026-07-02T04,29.7,73,1008,1.73,604,28.2\nS125,2026-07-02T05,30.5,70,1008,2.07,694,30.1\nS125,2026-07-02T06,28.7,76,1008,2.02,779,28.2\nS125,2026-07-02T07,29.3,74,1007,2.02,385,29.5\nS125,2026-07-02T08,29,70,1006,2.22,388,28.9\nS125,2026-07-02T09,29.4,69,1006,1.74,321,28.7\nS125,2026-07-06T00,24.5,99,1009,0.36,36,26.2\nS125,2026-07-06T01,26.2,94,1010,0.35,161,28.6\nS125,2026-07-06T02,27.5,85,1010,1.56,252,30.3\nS125,2026-07-06T03,29.2,77,1010,1.85,483,30.2\nS125,2026-07-06T04,30.7,70,1009,2.2,735,29.7\nS125,2026-07-06T05,31.3,68,1009,2.33,786,30.1\nS125,2026-07-06T06,30.8,66,1008,2.23,697,31.4\nS125,2026-07-06T07,30.3,72,1008,0.75,462,30\nS125,2026-07-06T08,30.2,70,1007,1.1,625,28.3\nS125,2026-07-06T09,28.5,78,1007,0.96,389,27.3\nS125,2026-07-10T00,25.8,91,1009,0.79,44,25.9\nS125,2026-07-10T01,28.1,84,1010,0.76,220,28\nS125,2026-07-10T02,27.8,81,1010,1.75,416,27.3\nS125,2026-07-10T03,29.9,71,1010,1.64,574,31.5\nS125,2026-07-10T04,31.2,64,1009,2.07,697,31.4\nS125,2026-07-10T05,31.7,62,1008,2.21,793,28.4\nS125,2026-07-10T06,32,60,1008,2.66,824,27.5\nS125,2026-07-10T07,31.8,61,1007,2.63,754,29.5\nS125,2026-07-10T08,31.5,61,1006,2.65,658,29.6\nS125,2026-07-10T09,31,61,1006,2.53,486,27.7\nS125,2026-07-14T00,26.3,87,1008,1.62,39,26.6\nS125,2026-07-14T01,27.9,82,1008,2.39,197,28.1\nS125,2026-07-14T02,29.1,74,1009,3.27,422,28.8\nS125,2026-07-14T03,30.3,69,1009,3.29,596,29.5\nS125,2026-07-14T04,30.9,65,1008,3.21,627,30.8\nS125,2026-07-14T05,31.5,62,1008,2.97,754,30.8\nS125,2026-07-14T06,32.2,57,1007,3.34,713,28.7\nS125,2026-07-14T07,31.9,58,1007,3.34,677,28.6\nS125,2026-07-14T08,31.3,60,1006,3.08,458,29.1\nS125,2026-07-14T09,30.9,60,1006,2.98,396,29.2\nS125,2026-07-18T00,25.7,95,1009,1.14,41,26.4\nS125,2026-07-18T01,28.1,85,1010,0.96,208,28.7\nS125,2026-07-18T02,29.6,74,1010,2.06,410,29.6\nS125,2026-07-18T03,30.3,68,1010,2.3,544,30.4\nS125,2026-07-18T04,31.2,64,1009,2.22,678,31.1\nS125,2026-07-18T05,31.9,61,1008,2,824,30.9\nS125,2026-07-18T06,32.4,58,1008,2.27,861,29.6\nS125,2026-07-18T07,32.3,58,1006,2.23,760,30.1\nS125,2026-07-18T08,31.7,58,1006,2.11,568,29.6\nS125,2026-07-18T09,28.9,74,1007,1.63,310,27.7\nS125,2026-07-22T00,26.3,87,1010,1.39,43,26.3\nS125,2026-07-22T01,28.1,82,1010,0.73,206,29\nS125,2026-07-22T02,29.7,70,1011,2.08,427,27.8\nS125,2026-07-22T03,27.8,79,1011,1.57,539,28.9\nS125,2026-07-22T04,27.5,83,1010,1.44,416,24.1\nS125,2026-07-22T05,29,80,1010,1.16,609,24.6\nS125,2026-07-22T06,27.6,83,1010,2.15,599,24.6\nS125,2026-07-22T07,27.2,79,1009,2.9,495,30.3\nS125,2026-07-22T08,27.5,80,1008,2.1,409,27.2\nS125,2026-07-22T09,28.2,75,1008,1.7,421,27.2\nS125,2026-07-26T00,23.8,99,1007,1.92,37,25\nS125,2026-07-26T01,25.1,97,1008,2.22,128,25.2\nS125,2026-07-26T02,25.7,92,1008,0.29,233,28\nS125,2026-07-26T03,26.5,90,1008,1.52,232,28.5\nS125,2026-07-26T04,28.6,79,1008,2.65,614,28.5\nS125,2026-07-26T05,26.7,86,1008,2.22,525,25.8\nS125,2026-07-26T06,27.7,82,1007,3.68,442,28.9\nS125,2026-07-26T07,27.2,81,1006,2.85,353,26.7\nS125,2026-07-26T08,29,71,1006,2.8,614,27.4\nS125,2026-07-26T09,28.2,75,1006,1.96,310,29.8\nS126,2026-04-01T00,25.2,95,1009,1.38,51,24.9\nS126,2026-04-01T01,27.7,84,1010,1.7,264,28.1\nS126,2026-04-01T02,29.6,71,1010,2.15,496,28.8\nS126,2026-04-01T03,31.2,64,1011,1.83,694,29.3\nS126,2026-04-01T04,32.5,59,1010,1.63,875,30.4\nS126,2026-04-01T05,33.3,56,1009,1.42,931,30.3\nS126,2026-04-01T06,33.4,53,1008,1.15,885,30.3\nS126,2026-04-01T07,33.7,52,1007,1.77,814,30.2\nS126,2026-04-01T08,32.1,55,1006,2.83,632,31.5\nS126,2026-04-01T09,28.7,73,1006,2.29,348,28.8\nS126,2026-04-05T00,25.8,92,1008,2.16,58,25.3\nS126,2026-04-05T01,27.9,83,1008,0.3,271,28.8\nS126,2026-04-05T02,29.5,73,1009,1.29,493,30.5\nS126,2026-04-05T03,30.6,66,1010,1.8,655,27.5\nS126,2026-04-05T04,31.2,67,1009,1.51,706,30.1\nS126,2026-04-05T05,31,67,1008,1.73,647,28.7\nS126,2026-04-05T06,33.4,56,1007,2.49,629,32\nS126,2026-04-05T07,31.1,66,1006,1.94,694,29.2\nS126,2026-04-05T08,31.5,63,1006,1.04,604,31.4\nS126,2026-04-05T09,29.7,70,1005,1.42,422,26.4\nS126,2026-04-09T00,24.3,99,1010,2.08,52,24.7\nS126,2026-04-09T01,25.7,95,1011,0.96,172,28.1\nS126,2026-04-09T02,28.4,80,1012,0.67,455,28.7\nS126,2026-04-09T03,29.5,75,1012,0.4,592,29.3\nS126,2026-04-09T04,30.6,71,1012,0.81,736,29.6\nS126,2026-04-09T05,31.7,66,1010,0.65,826,30.7\nS126,2026-04-09T06,31.7,66,1010,1.39,894,30\nS126,2026-04-09T07,31.3,69,1009,1.84,800,29.6\nS126,2026-04-09T08,28.8,81,1008,1.84,468,29.3\nS126,2026-04-09T09,28.8,79,1008,1.53,263,29.2\nS126,2026-04-13T00,26.3,96,1010,1.48,65,26\nS126,2026-04-13T01,28.8,85,1010,1.73,268,29.6\nS126,2026-04-13T02,30.5,74,1010,2.69,520,29.9\nS126,2026-04-13T03,31.6,68,1010,2.91,721,31.2\nS126,2026-04-13T04,30.9,68,1010,2.31,713,32\nS126,2026-04-13T05,32.2,65,1009,2.04,821,32.1\nS126,2026-04-13T06,31.9,61,1008,2.68,911,32.4\nS126,2026-04-13T07,32.2,62,1007,2.07,842,30.2\nS126,2026-04-13T08,31.4,63,1006,2.31,637,28.1\nS126,2026-04-13T09,29.8,71,1007,1.65,396,28.2\nS126,2026-04-17T00,26.3,87,1009,1.86,62,26\nS126,2026-04-17T01,28.3,80,1009,1.1,256,30.5\nS126,2026-04-17T02,30.5,69,1010,1.85,524,30.6\nS126,2026-04-17T03,31.4,65,1010,2.98,707,31.2\nS126,2026-04-17T04,31,68,1010,3.16,857,31.7\nS126,2026-04-17T05,32.1,64,1009,2.2,843,32.5\nS126,2026-04-17T06,29.5,75,1008,3.4,775,30.5\nS126,2026-04-17T07,30.8,66,1008,3.18,738,29.9\nS126,2026-04-17T08,30.1,66,1007,2.33,652,28.5\nS126,2026-04-17T09,30.5,66,1005,1.77,407,27\nS126,2026-04-21T00,24.2,95,1008,0.18,60,25.6\nS126,2026-04-21T01,25.7,90,1009,0.96,127,27.5\nS126,2026-04-21T02,26.7,86,1010,1.17,278,29.4\nS126,2026-04-21T03,28.5,77,1010,0.83,470,31\nS126,2026-04-21T04,30.1,72,1009,1.3,677,26.8\nS126,2026-04-21T05,30.8,69,1008,1.32,681,28.3\nS126,2026-04-21T06,25.4,93,1008,1.53,386,27.7\nS126,2026-04-21T07,25.6,95,1007,1.41,122,26.4\nS126,2026-04-21T08,26.5,91,1007,0.67,340,24\nS126,2026-04-21T09,26,91,1007,0.86,195,24.1\nS126,2026-04-25T00,25.9,95,1008,1.54,69,25.9\nS126,2026-04-25T01,28.6,83,1009,0.97,282,29.5\nS126,2026-04-25T02,30.4,73,1010,1.96,514,29.9\nS126,2026-04-25T03,31.6,68,1010,2.2,718,31.4\nS126,2026-04-25T04,32.1,67,1009,2.44,806,31.4\nS126,2026-04-25T05,29.7,75,1009,1.47,733,32.1\nS126,2026-04-25T06,32.6,66,1007,2.14,844,31.3\nS126,2026-04-25T07,33,63,1006,2.32,826,31.8\nS126,2026-04-25T08,30.4,73,1006,3.06,617,30.3\nS126,2026-04-25T09,30.9,70,1006,1.56,466,28\nS126,2026-04-29T00,26.4,94,1008,1.2,62,26.1\nS126,2026-04-29T01,28.7,84,1009,1.76,270,28.8\nS126,2026-04-29T02,28.5,81,1010,1.61,363,29.8\nS126,2026-04-29T03,30.4,75,1010,1.79,602,31.1\nS126,2026-04-29T04,31.6,70,1009,1.79,752,31.2\nS126,2026-04-29T05,32.5,64,1008,1.87,888,30.7\nS126,2026-04-29T06,33.1,57,1007,1.65,829,31.7\nS126,2026-04-29T07,32.9,57,1006,1.56,840,30.9\nS126,2026-04-29T08,31.3,62,1006,2.02,616,30\nS126,2026-04-29T09,30.6,65,1005,0.32,340,26.7\nS126,2026-05-03T00,25.8,95,1007,0.92,46,25.3\nS126,2026-05-03T01,28,87,1008,1.56,259,29.9\nS126,2026-05-03T02,29.4,80,1009,0.82,472,30.6\nS126,2026-05-03T03,30.6,75,1009,0.62,636,31\nS126,2026-05-03T04,31.3,73,1009,0.94,712,31.2\nS126,2026-05-03T05,31.9,69,1008,1.25,791,31.5\nS126,2026-05-03T06,31.7,68,1007,1.05,655,30.7\nS126,2026-05-03T07,27.6,84,1007,4.36,522,24.9\nS126,2026-05-03T08,25.7,92,1007,1.19,167,24\nS126,2026-05-03T09,25,95,1006,1.53,111,24.4\nS126,2026-05-07T00,25.3,94,1007,0.81,56,25.2\nS126,2026-05-07T01,27,92,1008,0.72,195,28.8\nS126,2026-05-07T02,28.8,83,1008,1.36,366,30.6\nS126,2026-05-07T03,29.5,80,1008,1.84,479,31.3\nS126,2026-05-07T04,30.4,75,1008,2.11,678,31.7\nS126,2026-05-07T05,30,74,1007,2.5,722,32.1\nS126,2026-05-07T06,29.7,78,1006,0.11,618,32.3\nS126,2026-05-07T07,29.4,76,1006,2.42,565,32.5\nS126,2026-05-07T08,28.2,81,1004,2.3,378,31.3\nS126,2026-05-07T09,28.7,79,1004,1.69,262,29.3\nS126,2026-05-11T00,25.8,96,1008,0.85,64,25.8\nS126,2026-05-11T01,28.7,83,1009,0.35,260,29.6\nS126,2026-05-11T02,30.1,74,1009,0.52,455,31.1\nS126,2026-05-11T03,31.1,69,1010,1.78,672,29.9\nS126,2026-05-11T04,31.5,70,1009,1.59,785,28.6\nS126,2026-05-11T05,31.9,68,1008,1.62,883,27.7\nS126,2026-05-11T06,30.6,69,1007,0.74,679,29.9\nS126,2026-05-11T07,30,72,1006,1.76,589,29.9\nS126,2026-05-11T08,30.1,71,1005,1.36,472,29\nS126,2026-05-11T09,30.4,71,1005,0.65,404,28.3\nS126,2026-05-15T00,24.3,99,1008,0.14,31,25.7\nS126,2026-05-15T01,24.6,97,1009,0.45,64,25.3\nS126,2026-05-15T02,25.1,98,1009,0.56,104,25.2\nS126,2026-05-15T03,24.9,97,1010,1.96,199,25.2\nS126,2026-05-15T04,24.9,96,1009,0.67,152,25.4\nS126,2026-05-15T05,24.7,97,1008,0.89,49,25.8\nS126,2026-05-15T06,26,95,1007,3.08,146,25.3\nS126,2026-05-15T07,26.4,88,1006,3.05,267,27.3\nS126,2026-05-15T08,27.9,77,1005,2.64,499,27.3\nS126,2026-05-15T09,28.2,75,1005,2.69,472,26.7\nS126,2026-05-19T00,25.4,97,1008,0.35,58,25.6\nS126,2026-05-19T01,28.3,85,1009,0.35,234,30\nS126,2026-05-19T02,29.8,79,1008,0.51,398,31.1\nS126,2026-05-19T03,30.3,77,1008,0.71,380,31.4\nS126,2026-05-19T04,30.9,73,1008,0.61,409,31.5\nS126,2026-05-19T05,31.5,69,1007,0.65,496,31.7\nS126,2026-05-19T06,29.9,80,1006,2.52,742,31.7\nS126,2026-05-19T07,28,90,1006,1.2,557,31.6\nS126,2026-05-19T08,28.1,87,1005,0.41,449,32.6\nS126,2026-05-19T09,29.2,83,1004,0.46,371,30.2\nS126,2026-05-23T00,26,97,1010,1.21,59,25.8\nS126,2026-05-23T01,28.9,86,1011,0.91,218,30\nS126,2026-05-23T02,30.6,74,1011,1.17,464,30.8\nS126,2026-05-23T03,31.5,68,1011,1.52,568,29.3\nS126,2026-05-23T04,32.4,65,1010,0.93,751,31.5\nS126,2026-05-23T05,32.5,63,1010,1.03,839,32.6\nS126,2026-05-23T06,29,80,1009,2.69,582,28.6\nS126,2026-05-23T07,28.7,81,1009,2.2,542,23.9\nS126,2026-05-23T08,30.3,72,1008,0.96,636,26.4\nS126,2026-05-23T09,30.2,69,1008,1.01,400,26.7\nS126,2026-05-27T00,26,91,1011,1.53,61,24.5\nS126,2026-05-27T01,28.1,82,1011,1.14,243,28.8\nS126,2026-05-27T02,30,72,1011,0.9,445,30.2\nS126,2026-05-27T03,31.6,64,1011,1.2,593,30.4\nS126,2026-05-27T04,32.6,59,1011,1.45,726,31.4\nS126,2026-05-27T05,32.6,55,1010,2.23,780,31.2\nS126,2026-05-27T06,32.9,54,1009,3.15,715,30.5\nS126,2026-05-27T07,32.8,55,1009,2.93,722,29.5\nS126,2026-05-27T08,32,59,1008,2.7,573,29\nS126,2026-05-27T09,31.2,61,1008,2.38,395,29.2\nS126,2026-05-31T00,27.5,90,1009,1.99,62,26.3\nS126,2026-05-31T01,28.7,83,1010,0.8,239,30\nS126,2026-05-31T02,27.7,85,1010,1.36,406,29.5\nS126,2026-05-31T03,30,73,1010,1.34,561,31.3\nS126,2026-05-31T04,31.6,67,1009,1.95,721,31.2\nS126,2026-05-31T05,32.2,66,1009,2.45,831,31.9\nS126,2026-05-31T06,31,69,1008,2.42,845,30.3\nS126,2026-05-31T07,28.6,81,1008,1.1,605,28.4\nS126,2026-05-31T08,30.1,73,1007,1.75,575,27.5\nS126,2026-05-31T09,30,72,1007,2.29,379,27.3\nS126,2026-06-04T00,28.6,84,1008,2.2,60,27.4\nS126,2026-06-04T01,29.5,77,1009,3.04,224,30.6\nS126,2026-06-04T02,29,80,1010,3.74,353,30.9\nS126,2026-06-04T03,30.8,70,1009,3.96,505,31.4\nS126,2026-06-04T04,32.1,65,1009,4.03,749,30.4\nS126,2026-06-04T05,32.6,64,1008,4.03,830,30.4\nS126,2026-06-04T06,33.1,59,1007,4.17,814,31.1\nS126,2026-06-04T07,33.1,57,1006,3.95,729,32.4\nS126,2026-06-04T08,32.8,58,1006,2.93,594,29.8\nS126,2026-06-04T09,31.8,61,1006,2.29,394,28.6\nS126,2026-06-08T00,26.8,93,1010,1.78,47,26.3\nS126,2026-06-08T01,28,86,1011,2.08,152,28\nS126,2026-06-08T02,29.1,80,1011,2.51,314,29.5\nS126,2026-06-08T03,28.2,84,1011,2.79,313,31.8\nS126,2026-06-08T04,29.2,80,1010,2.2,435,32.3\nS126,2026-06-08T05,30.1,75,1009,2.74,688,30.8\nS126,2026-06-08T06,30.8,64,1010,3.15,670,31.9\nS126,2026-06-08T07,30.1,68,1008,2.85,636,31.4\nS126,2026-06-08T08,28.2,81,1009,2.52,463,29\nS126,2026-06-08T09,28.7,80,1008,2.06,336,26.4\nS126,2026-06-12T00,23.9,99,1013,1.23,41,25.7\nS126,2026-06-12T01,25.2,96,1014,0.36,167,27.9\nS126,2026-06-12T02,24.9,96,1015,2.63,194,30\nS126,2026-06-12T03,25.3,95,1014,2.46,262,24.9\nS126,2026-06-12T04,26.6,89,1014,2.06,467,23.5\nS126,2026-06-12T05,28.5,77,1013,2.82,543,23.5\nS126,2026-06-12T06,25.9,93,1013,1.51,801,25.8\nS126,2026-06-12T07,26.5,89,1012,1.79,174,25.9\nS126,2026-06-12T08,27.7,74,1010,1.77,262,25\nS126,2026-06-12T09,27.6,75,1010,2.07,142,25.3\nS126,2026-06-16T00,24.5,96,1011,1.26,37,25.5\nS126,2026-06-16T01,25.7,96,1011,0.56,137,26.7\nS126,2026-06-16T02,27.5,89,1012,1.39,358,28.7\nS126,2026-06-16T03,29.6,75,1011,2.02,538,29.7\nS126,2026-06-16T04,30.7,67,1011,2.51,629,30.9\nS126,2026-06-16T05,31.1,65,1010,2.93,707,30.2\nS126,2026-06-16T06,31,61,1010,3.15,762,30.1\nS126,2026-06-16T07,30.9,62,1009,3.23,509,32.3\nS126,2026-06-16T08,29.8,68,1008,3.62,286,29.8\nS126,2026-06-16T09,29.7,69,1008,3.23,376,30.8\nS126,2026-06-20T00,24.5,99,1011,0.89,43,25.5\nS126,2026-06-20T01,25.7,96,1012,0.57,149,27.2\nS126,2026-06-20T02,26.9,85,1012,2.2,317,29.9\nS126,2026-06-20T03,26,91,1012,1.52,360,29.6\nS126,2026-06-20T04,27.3,84,1012,1.7,409,28.5\nS126,2026-06-20T05,28.6,79,1011,1.48,515,25.1\nS126,2026-06-20T06,30,69,1010,2.33,684,29.6\nS126,2026-06-20T07,30.2,69,1009,2.17,713,29.2\nS126,2026-06-20T08,30.1,70,1008,1.77,610,29.6\nS126,2026-06-20T09,29.8,72,1007,1.65,432,29.4\nS126,2026-06-24T00,24.6,98,1010,0.21,45,23.1\nS126,2026-06-24T01,25.2,98,1010,1.16,77,24.4\nS126,2026-06-24T02,26.6,91,1010,0.78,213,28\nS126,2026-06-24T03,28.9,79,1010,0.65,462,29.9\nS126,2026-06-24T04,30.2,72,1010,1.87,639,30.9\nS126,2026-06-24T05,27.4,84,1009,2.98,756,28.3\nS126,2026-06-24T06,29.5,78,1008,2.66,595,27\nS126,2026-06-24T07,26.5,89,1008,2.46,556,24.1\nS126,2026-06-24T08,27,89,1008,0.82,302,26.1\nS126,2026-06-24T09,27.3,88,1008,1.62,350,25.8\nS126,2026-06-28T00,25.7,96,1009,1.28,47,25.4\nS126,2026-06-28T01,28.4,85,1009,1.12,204,29.3\nS126,2026-06-28T02,30.2,71,1009,2.12,419,29.7\nS126,2026-06-28T03,31,68,1010,2.49,570,30.6\nS126,2026-06-28T04,31.4,67,1009,2.33,612,31.6\nS126,2026-06-28T05,31.7,65,1008,2.74,678,31.4\nS126,2026-06-28T06,31.3,65,1008,2.94,507,31.7\nS126,2026-06-28T07,31.9,61,1007,3.25,680,31.7\nS126,2026-06-28T08,31.5,61,1006,3.36,463,31.5\nS126,2026-06-28T09,30.7,65,1006,3.57,412,31.2\nS126,2026-07-02T00,24.1,100,1009,0.94,38,24.4\nS126,2026-07-02T01,25.1,97,1010,0.82,101,25.8\nS126,2026-07-02T02,26.9,89,1010,0.54,267,28.7\nS126,2026-07-02T03,28.4,79,1010,1.4,402,28.3\nS126,2026-07-02T04,29.3,76,1009,1.77,567,28\nS126,2026-07-02T05,30.1,73,1009,2.26,684,28.5\nS126,2026-07-02T06,28.9,77,1009,2.11,788,29.4\nS126,2026-07-02T07,29.3,73,1008,2.29,473,29.8\nS126,2026-07-02T08,29.4,70,1008,2.24,404,30.2\nS126,2026-07-02T09,29.3,69,1007,1.92,332,29.9\nS126,2026-07-06T00,24.6,99,1011,0.68,39,24.5\nS126,2026-07-06T01,26.7,91,1011,0.49,185,27.8\nS126,2026-07-06T02,28.2,82,1011,1.39,293,30.2\nS126,2026-07-06T03,29.5,73,1011,2.47,513,31\nS126,2026-07-06T04,30.9,67,1010,2.54,708,30.7\nS126,2026-07-06T05,31.4,64,1010,2.77,779,31.6\nS126,2026-07-06T06,30.3,70,1009,2.7,695,30.7\nS126,2026-07-06T07,30.6,70,1009,0.67,558,31.1\nS126,2026-07-06T08,30.6,67,1008,2.3,625,31.4\nS126,2026-07-06T09,27.8,85,1009,0.95,409,28.8\nS126,2026-07-10T00,26.2,91,1010,1.57,43,24.7\nS126,2026-07-10T01,26.7,84,1011,1.71,207,28.8\nS126,2026-07-10T02,28.3,81,1012,1.32,403,27.8\nS126,2026-07-10T03,30.5,68,1011,2.2,604,27.8\nS126,2026-07-10T04,31.1,65,1011,2.97,695,32.3\nS126,2026-07-10T05,31.3,64,1010,2.85,796,30.5\nS126,2026-07-10T06,31.7,62,1009,2.84,816,29.5\nS126,2026-07-10T07,31.6,61,1008,2.69,766,30\nS126,2026-07-10T08,31.4,61,1008,2.74,661,30.7\nS126,2026-07-10T09,30.9,62,1008,2.86,493,28.6\nS126,2026-07-14T00,26.9,86,1009,2.14,37,26\nS126,2026-07-14T01,28.3,78,1010,3.22,192,28.8\nS126,2026-07-14T02,29.5,71,1010,3.99,418,29.4\nS126,2026-07-14T03,30.4,67,1010,4.13,599,30.6\nS126,2026-07-14T04,30.9,65,1010,4.32,649,31.4\nS126,2026-07-14T05,31.4,63,1009,4.14,765,30\nS126,2026-07-14T06,32.2,57,1009,4.19,750,31.6\nS126,2026-07-14T07,31.8,58,1008,4.25,713,29.5\nS126,2026-07-14T08,31.1,59,1008,3.83,497,29.8\nS126,2026-07-14T09,30.7,61,1007,3.74,397,28.7\nS126,2026-07-18T00,25.9,95,1010,1.24,41,25.8\nS126,2026-07-18T01,27.9,88,1011,0.82,200,28.7\nS126,2026-07-18T02,29.6,75,1011,2.26,404,30.2\nS126,2026-07-18T03,30.4,70,1011,2.48,552,29.6\nS126,2026-07-18T04,31.1,65,1010,2.58,671,30.4\nS126,2026-07-18T05,31.6,62,1010,2.44,804,31.1\nS126,2026-07-18T06,31,61,1009,3.05,843,29.5\nS126,2026-07-18T07,31.3,64,1008,2.98,701,30.2\nS126,2026-07-18T08,31.2,61,1008,2.98,579,30.1\nS126,2026-07-18T09,29.4,74,1008,0.14,334,28.7\nS126,2026-07-22T00,26.8,85,1011,1.92,42,25.9\nS126,2026-07-22T01,28.5,78,1012,1.37,202,29.6\nS126,2026-07-22T02,29.9,69,1012,2.11,438,31.6\nS126,2026-07-22T03,27.8,81,1012,1,492,25.9\nS126,2026-07-22T04,28.4,81,1011,1.07,468,23.8\nS126,2026-07-22T05,29.6,76,1011,1.2,671,24.9\nS126,2026-07-22T06,27.2,84,1011,2.77,587,24.7\nS126,2026-07-22T07,26.9,82,1011,3.79,460,26.1\nS126,2026-07-22T08,27.5,79,1009,2.48,424,28.4\nS126,2026-07-22T09,28.1,75,1009,1.82,430,28.9\nS126,2026-07-26T00,24.4,99,1008,2.05,38,25.1\nS126,2026-07-26T01,24.9,96,1009,2.6,112,25.5\nS126,2026-07-26T02,25.6,94,1009,0.68,218,26.7\nS126,2026-07-26T03,26.8,91,1009,1.92,334,28\nS126,2026-07-26T04,28.3,78,1009,3.12,611,25.6\nS126,2026-07-26T05,27.5,84,1009,2.97,600,26.7\nS126,2026-07-26T06,29.1,71,1008,4.4,467,28.6\nS126,2026-07-26T07,27.4,79,1007,3.8,397,27.9\nS126,2026-07-26T08,29.1,71,1007,3.15,575,27.3\nS126,2026-07-26T09,28.4,74,1007,2.48,298,30\nS127,2026-04-01T00,26.5,89,1010,2.04,53,27.2\nS127,2026-04-01T01,28.1,79,1011,2.55,259,29.6\nS127,2026-04-01T02,29.4,71,1012,2.55,500,30.7\nS127,2026-04-01T03,30.5,65,1012,2.52,710,31.5\nS127,2026-04-01T04,31.5,60,1012,2.55,885,30.7\nS127,2026-04-01T05,32.2,57,1011,2.86,961,32.6\nS127,2026-04-01T06,32.5,53,1010,2.78,925,31.8\nS127,2026-04-01T07,32.4,54,1008,3.94,818,31.7\nS127,2026-04-01T08,31.5,58,1007,3.92,648,30.6\nS127,2026-04-01T09,30.7,58,1007,2.68,452,29.3\nS127,2026-04-05T00,27.3,85,1009,1.77,57,28\nS127,2026-04-05T01,28.8,75,1009,0.71,259,30.1\nS127,2026-04-05T02,30.4,66,1010,0.76,500,31.4\nS127,2026-04-05T03,31.3,59,1010,1.63,681,31.6\nS127,2026-04-05T04,31.6,60,1010,2.06,724,31.6\nS127,2026-04-05T05,32.2,59,1009,2.41,744,31\nS127,2026-04-05T06,31.8,57,1008,3.15,771,31.2\nS127,2026-04-05T07,31,60,1008,1.22,745,30.7\nS127,2026-04-05T08,30.7,63,1007,2.74,613,30.3\nS127,2026-04-05T09,30.2,66,1006,2.55,464,29.6\nS127,2026-04-09T00,25.6,95,1011,2.06,55,26.6\nS127,2026-04-09T01,26.5,90,1012,0.79,169,26.4\nS127,2026-04-09T02,27.5,87,1013,1.46,437,27.2\nS127,2026-04-09T03,28.3,84,1013,1.37,600,28.4\nS127,2026-04-09T04,29.2,80,1013,1.05,724,29.7\nS127,2026-04-09T05,30,78,1012,0.6,816,28.1\nS127,2026-04-09T06,29.2,82,1011,2.45,853,27.9\nS127,2026-04-09T07,27.1,92,1010,1.91,747,27.9\nS127,2026-04-09T08,28.1,84,1009,1.23,569,28.2\nS127,2026-04-09T09,28.4,81,1009,1.9,381,28.9\nS127,2026-04-13T00,27.8,90,1010,1.74,67,28.1\nS127,2026-04-13T01,28.9,81,1011,2.61,264,30\nS127,2026-04-13T02,29.7,77,1011,3.05,509,31.5\nS127,2026-04-13T03,30.4,73,1012,3.36,708,31.9\nS127,2026-04-13T04,30.6,72,1011,2.68,712,32.1\nS127,2026-04-13T05,31,70,1010,1.98,880,32.1\nS127,2026-04-13T06,31,65,1009,3.26,906,32.4\nS127,2026-04-13T07,31.6,64,1008,3.08,839,29.9\nS127,2026-04-13T08,30.8,69,1007,3.19,704,29.1\nS127,2026-04-13T09,30.1,69,1007,3.36,462,29.8\nS127,2026-04-17T00,27.8,78,1010,2.01,64,28.6\nS127,2026-04-17T01,29.1,73,1010,1.05,269,30.6\nS127,2026-04-17T02,30.5,66,1011,2.57,515,31.2\nS127,2026-04-17T03,31.1,63,1011,2.95,689,32.5\nS127,2026-04-17T04,31.4,62,1011,2.83,839,32.4\nS127,2026-04-17T05,31.9,59,1010,2.45,885,32.1\nS127,2026-04-17T06,29.9,66,1010,3.55,862,26.9\nS127,2026-04-17T07,30.6,64,1008,2.68,811,29.2\nS127,2026-04-17T08,31.1,61,1008,1.31,673,29.1\nS127,2026-04-17T09,31,60,1006,0.52,472,28.4\nS127,2026-04-21T00,24.8,94,1009,1.15,50,26.7\nS127,2026-04-21T01,25.7,88,1010,1.07,157,28.1\nS127,2026-04-21T02,26.8,83,1010,0.05,267,28.6\nS127,2026-04-21T03,28.4,79,1010,0.87,516,30\nS127,2026-04-21T04,29.7,75,1010,0.88,722,27\nS127,2026-04-21T05,29.7,77,1009,1.72,700,24.5\nS127,2026-04-21T06,25.9,90,1009,0.38,577,26.3\nS127,2026-04-21T07,27.2,85,1008,2.02,327,25.9\nS127,2026-04-21T08,27.7,86,1008,0.79,627,25.1\nS127,2026-04-21T09,26.4,87,1008,1.17,156,24.7\nS127,2026-04-25T00,27.7,88,1009,2.17,70,29.3\nS127,2026-04-25T01,29.3,79,1010,1.77,285,30.7\nS127,2026-04-25T02,30.6,70,1010,2.41,514,31.4\nS127,2026-04-25T03,31.1,68,1011,2.87,692,31.5\nS127,2026-04-25T04,31.2,67,1010,3.19,772,32\nS127,2026-04-25T05,31.3,65,1009,2.83,775,31\nS127,2026-04-25T06,33,58,1008,3.25,923,31.6\nS127,2026-04-25T07,32.9,56,1007,3.29,787,32.4\nS127,2026-04-25T08,32,60,1006,3.96,664,31.4\nS127,2026-04-25T09,30.1,65,1008,3.49,473,29.2\nS127,2026-04-29T00,27.8,89,1009,1.55,59,28.3\nS127,2026-04-29T01,28.5,76,1010,2.77,271,30.1\nS127,2026-04-29T02,28.5,81,1011,2.47,396,31.8\nS127,2026-04-29T03,29.8,77,1011,2.22,625,31\nS127,2026-04-29T04,30.7,73,1010,2.98,795,31.2\nS127,2026-04-29T05,31.2,68,1009,3.15,923,32.3\nS127,2026-04-29T06,31.8,62,1008,3.13,893,31.8\nS127,2026-04-29T07,31.9,60,1007,2.98,826,31.9\nS127,2026-04-29T08,31.5,63,1006,3.07,664,31.7\nS127,2026-04-29T09,31,65,1006,2.5,435,28.5\nS127,2026-05-03T00,27.4,81,1008,1.1,49,28.8\nS127,2026-05-03T01,29,76,1010,1.56,247,29.6\nS127,2026-05-03T02,30.2,70,1010,1.61,424,29.7\nS127,2026-05-03T03,31.2,66,1010,1.38,592,31.9\nS127,2026-05-03T04,32.1,63,1010,1.27,734,31.2\nS127,2026-05-03T05,32.1,63,1009,1.49,830,29.7\nS127,2026-05-03T06,31.5,63,1008,1.82,710,28.3\nS127,2026-05-03T07,27.7,84,1008,1.35,534,26.2\nS127,2026-05-03T08,27.7,83,1007,1.52,318,25.4\nS127,2026-05-03T09,27.6,83,1007,1.27,228,25.9\nS127,2026-05-07T00,26.7,93,1008,0.64,50,27.3\nS127,2026-05-07T01,27.7,89,1009,1.45,190,28.9\nS127,2026-05-07T02,28.3,84,1009,1.44,352,29.5\nS127,2026-05-07T03,29,80,1009,1.55,537,30.1\nS127,2026-05-07T04,29.4,77,1009,2.81,774,31.5\nS127,2026-05-07T05,28.6,81,1008,2.52,745,31.6\nS127,2026-05-07T06,29.9,73,1007,1.94,722,30.7\nS127,2026-05-07T07,28,85,1007,1.52,598,31.7\nS127,2026-05-07T08,28.4,83,1006,0.92,385,30.5\nS127,2026-05-07T09,28.9,79,1005,1.42,375,30.4\nS127,2026-05-11T00,26.7,93,1009,0.68,63,28.8\nS127,2026-05-11T01,28.6,85,1010,0.4,247,31.4\nS127,2026-05-11T02,29.8,77,1010,0,453,31.7\nS127,2026-05-11T03,30.6,71,1010,1.39,677,31.2\nS127,2026-05-11T04,30.9,69,1010,1.76,769,31.5\nS127,2026-05-11T05,31,68,1009,2.38,849,29.1\nS127,2026-05-11T06,30.3,71,1008,1.27,763,31.8\nS127,2026-05-11T07,30.6,69,1007,2.58,706,29.5\nS127,2026-05-11T08,30.1,73,1006,2.21,596,30.6\nS127,2026-05-11T09,29.9,75,1006,1.94,448,29.6\nS127,2026-05-15T00,24.9,98,1009,1.9,43,26.3\nS127,2026-05-15T01,24.8,99,1010,2.55,50,26.3\nS127,2026-05-15T02,25.4,96,1010,1.42,86,24.8\nS127,2026-05-15T03,25.4,95,1011,2.14,161,23.9\nS127,2026-05-15T04,25.4,94,1010,1.2,110,24.9\nS127,2026-05-15T05,25.5,96,1009,1.03,59,25.3\nS127,2026-05-15T06,26.3,91,1008,3.89,224,25.3\nS127,2026-05-15T07,27.5,81,1007,3.92,437,27.4\nS127,2026-05-15T08,28.3,75,1006,3.01,514,26.6\nS127,2026-05-15T09,28.4,74,1006,3.1,444,26.3\nS127,2026-05-19T00,27.6,87,1009,0.98,67,29\nS127,2026-05-19T01,29.2,81,1010,0.79,250,30.3\nS127,2026-05-19T02,29.9,78,1009,0.96,392,30.8\nS127,2026-05-19T03,30,78,1009,1.1,378,30.3\nS127,2026-05-19T04,30.2,78,1009,1.05,400,31.8\nS127,2026-05-19T05,30.5,76,1008,0.93,520,31.4\nS127,2026-05-19T06,31,77,1007,1.55,757,29.5\nS127,2026-05-19T07,29.8,85,1007,0.67,661,31.6\nS127,2026-05-19T08,29.5,85,1006,0.72,522,29.1\nS127,2026-05-19T09,29.7,83,1005,1.01,442,29.5\nS127,2026-05-23T00,28.1,87,1011,1.18,63,28.6\nS127,2026-05-23T01,29.7,77,1012,1.63,234,30.4\nS127,2026-05-23T02,30.7,70,1012,1.65,472,30\nS127,2026-05-23T03,31,67,1012,1.75,599,31.7\nS127,2026-05-23T04,31.1,67,1012,1.83,755,32.1\nS127,2026-05-23T05,31.3,64,1011,2.02,819,31.8\nS127,2026-05-23T06,30.7,64,1010,2.75,681,29.2\nS127,2026-05-23T07,30,73,1010,2.66,591,26.7\nS127,2026-05-23T08,30.9,66,1009,1.37,569,26.8\nS127,2026-05-23T09,30.6,68,1009,0.83,386,27.5\nS127,2026-05-27T00,27.1,81,1012,1.71,55,26.2\nS127,2026-05-27T01,28.8,73,1012,1.57,249,30.1\nS127,2026-05-27T02,30.6,65,1012,0.87,462,29.9\nS127,2026-05-27T03,31.5,61,1012,1.98,632,29.5\nS127,2026-05-27T04,32.4,57,1012,1.68,788,31\nS127,2026-05-27T05,33.2,53,1011,2.42,837,31.3\nS127,2026-05-27T06,33.4,54,1010,4.37,789,31.7\nS127,2026-05-27T07,33.3,52,1010,4.14,753,30.4\nS127,2026-05-27T08,32.4,55,1009,3.53,610,30.7\nS127,2026-05-27T09,31.6,60,1009,2.8,407,29.1\nS127,2026-05-31T00,28.4,80,1010,2.77,62,29.1\nS127,2026-05-31T01,29.6,73,1010,1.96,243,30.9\nS127,2026-05-31T02,28.8,76,1011,1.79,441,31\nS127,2026-05-31T03,30.3,69,1011,0.35,554,31.7\nS127,2026-05-31T04,31.7,64,1010,1.22,734,32\nS127,2026-05-31T05,32.4,61,1010,2.06,843,32.8\nS127,2026-05-31T06,31.8,63,1009,2.55,826,31.9\nS127,2026-05-31T07,30.8,67,1009,2.1,623,28.3\nS127,2026-05-31T08,30.6,68,1008,2.54,588,27.6\nS127,2026-05-31T09,30.6,67,1008,2.23,427,27.4\nS127,2026-06-04T00,29.2,77,1009,3.02,61,29.1\nS127,2026-06-04T01,29.8,75,1010,3.27,200,30.1\nS127,2026-06-04T02,30.3,69,1011,3.64,374,30.7\nS127,2026-06-04T03,31.2,66,1010,3.76,504,31\nS127,2026-06-04T04,32.3,63,1010,4.27,743,31.4\nS127,2026-06-04T05,33,59,1009,4.13,831,31.8\nS127,2026-06-04T06,33.5,54,1008,4.51,831,31.8\nS127,2026-06-04T07,33.5,54,1007,4.97,716,32\nS127,2026-06-04T08,33.3,54,1007,3.67,634,30.8\nS127,2026-06-04T09,32.9,55,1007,1.95,412,29.5\nS127,2026-06-08T00,28.2,82,1011,2.26,42,27.9\nS127,2026-06-08T01,29,78,1012,2.95,133,29\nS127,2026-06-08T02,29.1,78,1012,3,249,31.5\nS127,2026-06-08T03,28.6,82,1012,2.3,251,31.9\nS127,2026-06-08T04,30.1,74,1011,1.94,588,31.7\nS127,2026-06-08T05,30.9,68,1010,1.99,678,31.6\nS127,2026-06-08T06,30.4,64,1011,3.65,706,31.5\nS127,2026-06-08T07,29.6,73,1009,0.85,535,31.7\nS127,2026-06-08T08,30.1,68,1010,2.71,467,29.5\nS127,2026-06-08T09,29.2,71,1010,3.31,310,25.7\nS127,2026-06-12T00,25.3,94,1014,1.6,27,26.8\nS127,2026-06-12T01,25.2,96,1015,1.96,169,29.6\nS127,2026-06-12T02,25.1,96,1016,3.53,184,30.4\nS127,2026-06-12T03,25.3,93,1015,3.06,341,29.7\nS127,2026-06-12T04,26.3,90,1015,2.4,399,23.1\nS127,2026-06-12T05,27.6,81,1014,1.93,465,22.9\nS127,2026-06-12T06,26.5,89,1014,1.55,766,26\nS127,2026-06-12T07,27,82,1013,0.86,190,26.6\nS127,2026-06-12T08,28.1,73,1011,0.9,347,25.9\nS127,2026-06-12T09,28,72,1011,1.63,206,25.7\nS127,2026-06-16T00,25.9,91,1012,1.66,34,26.5\nS127,2026-06-16T01,26.9,85,1012,1.05,138,27.2\nS127,2026-06-16T02,28.3,77,1013,1.57,357,28.8\nS127,2026-06-16T03,29.6,71,1012,2.08,539,29.6\nS127,2026-06-16T04,30.2,70,1012,2.66,594,32\nS127,2026-06-16T05,31.1,63,1011,2.77,727,30.4\nS127,2026-06-16T06,31.6,59,1011,3.59,766,30.4\nS127,2026-06-16T07,30.9,62,1010,3.68,524,30.4\nS127,2026-06-16T08,30,67,1009,3.67,353,29\nS127,2026-06-16T09,30,67,1009,3.46,391,29.4\nS127,2026-06-20T00,26.5,84,1012,2.28,47,26\nS127,2026-06-20T01,26.9,84,1012,0.74,148,29.3\nS127,2026-06-20T02,28,81,1013,1.71,333,28.8\nS127,2026-06-20T03,27,85,1013,3.03,468,26.6\nS127,2026-06-20T04,27.6,83,1012,1.74,424,26.7\nS127,2026-06-20T05,28.5,77,1012,2.8,606,30\nS127,2026-06-20T06,29.6,70,1011,2.82,722,30.1\nS127,2026-06-20T07,29.8,70,1010,2.46,724,29.9\nS127,2026-06-20T08,29.7,71,1009,2.44,621,28.6\nS127,2026-06-20T09,29.4,69,1008,2.21,442,28.8\nS127,2026-06-24T00,25,98,1011,0.45,48,24.9\nS127,2026-06-24T01,25.5,99,1012,0.66,62,26.9\nS127,2026-06-24T02,27,89,1011,0.4,231,27.7\nS127,2026-06-24T03,28.7,80,1011,0.7,506,30.6\nS127,2026-06-24T04,29.3,76,1011,1.26,687,31.6\nS127,2026-06-24T05,27.9,83,1010,2.24,703,29.8\nS127,2026-06-24T06,30.1,68,1009,3.32,631,28.9\nS127,2026-06-24T07,27.1,85,1009,2.08,520,28.4\nS127,2026-06-24T08,27.3,85,1009,1.95,355,27.4\nS127,2026-06-24T09,28.4,80,1008,1.4,400,28.7\nS127,2026-06-28T00,27.9,82,1010,1.59,49,28\nS127,2026-06-28T01,29.5,72,1010,1.92,210,28.9\nS127,2026-06-28T02,30.4,67,1010,2.26,420,29.7\nS127,2026-06-28T03,31.1,63,1011,2.41,581,31.6\nS127,2026-06-28T04,31.9,61,1010,2.22,662,30.2\nS127,2026-06-28T05,32.1,59,1010,2.6,610,30.6\nS127,2026-06-28T06,32,59,1009,2.9,530,31.1\nS127,2026-06-28T07,32.4,58,1008,3.29,642,31\nS127,2026-06-28T08,31.7,59,1007,4.05,438,31.5\nS127,2026-06-28T09,31,62,1007,4.12,408,30.2\nS127,2026-07-02T00,25,97,1010,0.57,38,25\nS127,2026-07-02T01,26.2,94,1011,0.74,118,25.9\nS127,2026-07-02T02,27.6,85,1011,1.24,298,27.8\nS127,2026-07-02T03,28.1,80,1011,2.11,457,27.7\nS127,2026-07-02T04,28.4,78,1010,2.52,547,28.1\nS127,2026-07-02T05,28.7,76,1010,3.07,687,27.9\nS127,2026-07-02T06,28.5,77,1010,2.74,749,29.1\nS127,2026-07-02T07,28.8,74,1009,2.69,528,28.3\nS127,2026-07-02T08,28.9,72,1008,2.27,545,28.7\nS127,2026-07-02T09,28.8,74,1008,1.88,401,27.9\nS127,2026-07-06T00,26.1,90,1012,0.64,42,25.5\nS127,2026-07-06T01,27.6,82,1012,0.5,194,29.2\nS127,2026-07-06T02,28.6,75,1012,2.39,288,31\nS127,2026-07-06T03,30.1,67,1012,2.31,560,30.6\nS127,2026-07-06T04,31.2,62,1011,2.43,738,29.3\nS127,2026-07-06T05,31.8,60,1011,2.48,779,31.7\nS127,2026-07-06T06,32.7,56,1010,2.29,726,31.3\nS127,2026-07-06T07,31.7,58,1010,3.2,560,28.9\nS127,2026-07-06T08,31,62,1009,2.91,603,29\nS127,2026-07-06T09,30.7,64,1009,1.38,415,27.5\nS127,2026-07-10T00,28,79,1011,2.62,44,27\nS127,2026-07-10T01,29,72,1012,3.11,220,29.5\nS127,2026-07-10T02,29.6,67,1012,2.12,381,30.3\nS127,2026-07-10T03,31.1,59,1012,2.78,580,30\nS127,2026-07-10T04,31.4,57,1012,3.16,707,30.2\nS127,2026-07-10T05,31.8,57,1011,3.03,803,31.4\nS127,2026-07-10T06,32.2,55,1010,3.56,838,29.4\nS127,2026-07-10T07,32,55,1009,3.59,762,29.8\nS127,2026-07-10T08,31.8,56,1009,3.42,660,29.4\nS127,2026-07-10T09,31.4,57,1009,3.34,495,28.4\nS127,2026-07-14T00,28,79,1010,3.59,40,27.4\nS127,2026-07-14T01,28.8,74,1011,4.23,202,28.5\nS127,2026-07-14T02,29.8,68,1011,4.35,412,29\nS127,2026-07-14T03,30.8,62,1011,4.19,589,29.7\nS127,2026-07-14T04,31.3,59,1011,4.39,662,30.4\nS127,2026-07-14T05,31.7,58,1010,4.11,733,29.9\nS127,2026-07-14T06,32.9,52,1010,4.52,798,30.5\nS127,2026-07-14T07,32.3,53,1009,4.44,744,30.7\nS127,2026-07-14T08,32,53,1009,4.08,587,29.1\nS127,2026-07-14T09,31.4,55,1008,4.03,428,28.7\nS127,2026-07-18T00,27.8,83,1011,1.86,42,27.5\nS127,2026-07-18T01,29,75,1012,2.03,206,29.2\nS127,2026-07-18T02,29.8,69,1012,2.64,377,30.6\nS127,2026-07-18T03,30.6,64,1012,2.41,534,30.7\nS127,2026-07-18T04,31.7,58,1011,2.59,711,31.8\nS127,2026-07-18T05,32.3,55,1011,2.57,822,30.6\nS127,2026-07-18T06,33.7,51,1010,2.94,848,31.3\nS127,2026-07-18T07,32.8,52,1008,3.02,745,31.9\nS127,2026-07-18T08,31.8,54,1009,3.54,627,30.8\nS127,2026-07-18T09,31.5,58,1008,2.36,390,26.4\nS127,2026-07-22T00,28,78,1012,2.29,42,26.9\nS127,2026-07-22T01,29.1,71,1013,2.02,202,29.3\nS127,2026-07-22T02,29.8,66,1013,2.21,431,30\nS127,2026-07-22T03,30.6,63,1013,1.9,560,30.3\nS127,2026-07-22T04,30.5,64,1012,2.33,608,26.3\nS127,2026-07-22T05,30.5,63,1012,2.61,697,25.5\nS127,2026-07-22T06,27.6,77,1012,3.75,536,25.1\nS127,2026-07-22T07,27.1,80,1012,3.65,497,25.8\nS127,2026-07-22T08,27.7,77,1010,2.6,438,28\nS127,2026-07-22T09,28.1,75,1010,2.23,429,26.9\nS127,2026-07-26T00,24.9,96,1010,1.01,37,26.4\nS127,2026-07-26T01,25.6,94,1010,1.95,134,24.6\nS127,2026-07-26T02,26.1,92,1010,1.25,214,27.5\nS127,2026-07-26T03,27.6,82,1010,2.3,444,27.9\nS127,2026-07-26T04,28,78,1010,3.1,597,27.6\nS127,2026-07-26T05,28.4,79,1010,2.58,654,27\nS127,2026-07-26T06,28.2,74,1010,3.03,500,27.6\nS127,2026-07-26T07,27.9,74,1008,3.83,427,26.8\nS127,2026-07-26T08,28.3,74,1008,3.1,519,29\nS127,2026-07-26T09,28.7,72,1008,2.51,362,29.2\nS128,2026-04-01T00,25.9,93,1009,1.46,53,26.9\nS128,2026-04-01T01,27.9,82,1010,1.98,265,28.9\nS128,2026-04-01T02,29.5,71,1011,2.19,503,28.4\nS128,2026-04-01T03,30.8,64,1011,2.19,705,30.2\nS128,2026-04-01T04,32,60,1011,2.16,888,29.9\nS128,2026-04-01T05,32.7,57,1010,2.25,937,31.4\nS128,2026-04-01T06,33,54,1009,2.3,912,29.4\nS128,2026-04-01T07,32.6,54,1007,3.08,822,32.7\nS128,2026-04-01T08,31.5,58,1006,3.02,685,30.5\nS128,2026-04-01T09,30.9,59,1006,2.12,456,27.8\nS128,2026-04-05T00,26.5,88,1008,1.74,57,26.8\nS128,2026-04-05T01,28.5,78,1009,0.21,268,28.7\nS128,2026-04-05T02,30.3,68,1009,0.75,506,29.9\nS128,2026-04-05T03,31.5,61,1010,1,664,28\nS128,2026-04-05T04,32.4,58,1009,1.56,775,29\nS128,2026-04-05T05,32.4,57,1008,1.66,602,33.4\nS128,2026-04-05T06,32.8,56,1007,2.88,683,29.8\nS128,2026-04-05T07,29.4,69,1007,1.38,685,28.7\nS128,2026-04-05T08,31.1,60,1006,2.04,578,29\nS128,2026-04-05T09,30.4,64,1006,1.02,423,27.1\nS128,2026-04-09T00,25.1,96,1011,1.79,52,25.2\nS128,2026-04-09T01,26.1,91,1012,1.42,169,27.4\nS128,2026-04-09T02,27.9,84,1012,1.03,430,31.1\nS128,2026-04-09T03,29.2,79,1012,0.96,595,28.8\nS128,2026-04-09T04,30.2,74,1012,0.55,718,29.8\nS128,2026-04-09T05,31.3,69,1011,0.38,813,29.2\nS128,2026-04-09T06,31.2,68,1010,1.15,865,29.5\nS128,2026-04-09T07,28.4,78,1009,2.44,748,28.8\nS128,2026-04-09T08,28.3,79,1008,1.03,401,28.5\nS128,2026-04-09T09,28.8,78,1008,1.35,344,28.9\nS128,2026-04-13T00,27.2,94,1010,1.19,68,27.6\nS128,2026-04-13T01,28.8,85,1010,2,264,29.9\nS128,2026-04-13T02,30.1,76,1011,2.6,500,30.7\nS128,2026-04-13T03,30.8,72,1011,3.18,704,31.5\nS128,2026-04-13T04,30.9,69,1010,2.39,736,31.4\nS128,2026-04-13T05,31.5,68,1009,2.55,900,31.6\nS128,2026-04-13T06,31.1,64,1008,3.19,894,33.1\nS128,2026-04-13T07,31.4,65,1007,2.7,824,29.8\nS128,2026-04-13T08,30.7,70,1007,2.26,682,28.7\nS128,2026-04-13T09,30.4,68,1007,2.33,420,28.9\nS128,2026-04-17T00,27.5,82,1009,1.37,65,28.4\nS128,2026-04-17T01,28.8,77,1010,1.18,275,30.7\nS128,2026-04-17T02,30.2,71,1010,1.84,513,31.9\nS128,2026-04-17T03,30.7,70,1010,2.72,697,31.4\nS128,2026-04-17T04,31.2,65,1010,2.84,850,31.5\nS128,2026-04-17T05,30.9,69,1009,2.06,844,32.2\nS128,2026-04-17T06,29.5,72,1009,3.1,827,28.9\nS128,2026-04-17T07,30,71,1008,2.42,795,30\nS128,2026-04-17T08,30,71,1007,1,682,29.6\nS128,2026-04-17T09,30.3,67,1006,1.08,431,27.8\nS128,2026-04-21T00,24.2,96,1009,0.49,55,26\nS128,2026-04-21T01,25.8,89,1009,0.65,162,26.8\nS128,2026-04-21T02,27.3,81,1010,0.35,349,29.2\nS128,2026-04-21T03,29.4,73,1010,1.03,556,31\nS128,2026-04-21T04,30.9,68,1009,0.71,774,28.4\nS128,2026-04-21T05,31.3,66,1008,0.49,818,25.1\nS128,2026-04-21T06,25.8,89,1008,1.55,601,25.1\nS128,2026-04-21T07,26.9,86,1007,1.66,294,25\nS128,2026-04-21T08,28,83,1007,0.6,485,24.5\nS128,2026-04-21T09,25.8,86,1007,2,138,23.9\nS128,2026-04-25T00,26.9,91,1008,1.55,72,28.1\nS128,2026-04-25T01,29,81,1009,1.15,287,29.1\nS128,2026-04-25T02,30.6,72,1010,2.19,518,30\nS128,2026-04-25T03,31.1,70,1010,2.5,690,30.8\nS128,2026-04-25T04,30.9,70,1009,3.09,772,32.4\nS128,2026-04-25T05,31.1,69,1009,2.18,771,31.7\nS128,2026-04-25T06,32.7,63,1007,3,944,31.6\nS128,2026-04-25T07,32.1,64,1006,3.29,786,31.2\nS128,2026-04-25T08,31,68,1006,3.18,644,30.6\nS128,2026-04-25T09,30.3,67,1007,3.06,504,29.2\nS128,2026-04-29T00,26.9,93,1008,1.2,56,27.1\nS128,2026-04-29T01,27.7,81,1010,2.33,271,30\nS128,2026-04-29T02,28.8,80,1010,1.62,380,29.4\nS128,2026-04-29T03,30.4,76,1010,1.99,627,32.1\nS128,2026-04-29T04,31.3,71,1009,2.6,764,31.9\nS128,2026-04-29T05,31.9,65,1008,2.55,923,32.3\nS128,2026-04-29T06,32.6,57,1007,2.49,854,32.4\nS128,2026-04-29T07,32.6,56,1006,2.12,841,32.2\nS128,2026-04-29T08,31.9,58,1006,1.7,651,31.5\nS128,2026-04-29T09,31.5,60,1005,1.5,436,28.1\nS128,2026-05-03T00,26.3,91,1008,1.34,50,27.5\nS128,2026-05-03T01,28.1,85,1009,1.07,246,27.7\nS128,2026-05-03T02,29.7,78,1009,1.39,452,30.3\nS128,2026-05-03T03,30.7,74,1009,1.12,609,31.9\nS128,2026-05-03T04,31.6,71,1009,1.14,730,31.2\nS128,2026-05-03T05,32.1,70,1008,1.1,809,31.1\nS128,2026-05-03T06,32,67,1008,1.65,666,27.9\nS128,2026-05-03T07,27.4,81,1007,1.84,519,23.8\nS128,2026-05-03T08,27.4,83,1007,0.4,272,23.9\nS128,2026-05-03T09,27.4,83,1006,1.38,224,24.5\nS128,2026-05-07T00,25.9,98,1008,0.92,53,25.6\nS128,2026-05-07T01,27.5,92,1008,0.89,185,29.4\nS128,2026-05-07T02,28.4,84,1008,1.42,346,28.8\nS128,2026-05-07T03,29.2,80,1008,1.57,511,31.4\nS128,2026-05-07T04,30.2,76,1008,1.91,750,31.7\nS128,2026-05-07T05,29.6,76,1008,2.25,753,31.7\nS128,2026-05-07T06,30,75,1007,1.36,623,32\nS128,2026-05-07T07,29,78,1006,1.97,576,32.7\nS128,2026-05-07T08,28.9,78,1005,1.39,352,31.5\nS128,2026-05-07T09,29,78,1004,1.57,361,29.7\nS128,2026-05-11T00,25.8,97,1008,0.57,64,27.8\nS128,2026-05-11T01,28.5,84,1009,0.45,250,30.7\nS128,2026-05-11T02,30.1,73,1010,0.28,459,28.9\nS128,2026-05-11T03,31.3,65,1010,1.02,668,29.2\nS128,2026-05-11T04,31.8,65,1009,1.34,771,26.3\nS128,2026-05-11T05,32,66,1008,1.9,857,27.3\nS128,2026-05-11T06,30,72,1008,0.5,687,30.6\nS128,2026-05-11T07,31,69,1006,1.75,664,30.4\nS128,2026-05-11T08,30.8,70,1005,1.22,582,29.2\nS128,2026-05-11T09,30.4,72,1005,0.65,390,28.7\nS128,2026-05-15T00,24.7,100,1008,1.5,46,25.9\nS128,2026-05-15T01,24.8,100,1009,1.59,68,25.8\nS128,2026-05-15T02,25.1,97,1009,0.61,119,24.6\nS128,2026-05-15T03,25.2,97,1010,1.98,197,24.7\nS128,2026-05-15T04,25.1,97,1010,1.44,141,24.5\nS128,2026-05-15T05,24.9,97,1008,1.06,83,25\nS128,2026-05-15T06,26,94,1008,2.51,192,25.2\nS128,2026-05-15T07,27.4,83,1006,2.97,462,27.1\nS128,2026-05-15T08,28.3,77,1005,2.27,507,26.5\nS128,2026-05-15T09,28.6,74,1005,2.37,457,26.1\nS128,2026-05-19T00,26,96,1008,0.51,61,27.8\nS128,2026-05-19T01,28.5,85,1009,0.35,239,30.1\nS128,2026-05-19T02,30,78,1009,0.73,431,30.4\nS128,2026-05-19T03,30.3,77,1008,1.1,434,31\nS128,2026-05-19T04,30.5,76,1008,1.1,412,30.9\nS128,2026-05-19T05,30.8,75,1007,1.13,493,32.5\nS128,2026-05-19T06,29.8,81,1006,1.94,762,28.7\nS128,2026-05-19T07,29.5,85,1006,0.79,619,32.8\nS128,2026-05-19T08,29.5,85,1005,0.88,483,29.5\nS128,2026-05-19T09,29.7,83,1005,0.22,432,32.4\nS128,2026-05-23T00,26.9,95,1011,0.78,61,28\nS128,2026-05-23T01,29.2,82,1011,1.23,231,29.9\nS128,2026-05-23T02,30.4,74,1012,1.46,466,28.7\nS128,2026-05-23T03,31,71,1011,1.56,589,30\nS128,2026-05-23T04,30.6,72,1011,2.05,725,32\nS128,2026-05-23T05,30.9,70,1010,2.27,798,31.6\nS128,2026-05-23T06,29.2,78,1010,2.67,510,25.2\nS128,2026-05-23T07,29.7,76,1009,1.69,612,26.4\nS128,2026-05-23T08,30.7,70,1008,1.27,618,27\nS128,2026-05-23T09,29.9,73,1008,1.15,415,27.4\nS128,2026-05-27T00,26,91,1011,1.38,54,25.5\nS128,2026-05-27T01,28,84,1011,1.03,253,29.8\nS128,2026-05-27T02,29.8,74,1011,0.7,460,31.4\nS128,2026-05-27T03,31,68,1012,1.76,626,33\nS128,2026-05-27T04,32,63,1011,1.61,793,32.1\nS128,2026-05-27T05,32.7,58,1010,1.76,765,31.3\nS128,2026-05-27T06,32.5,58,1009,3.19,707,29.8\nS128,2026-05-27T07,32.5,56,1009,2.65,698,29\nS128,2026-05-27T08,31.4,60,1008,2.86,597,28.7\nS128,2026-05-27T09,30.7,66,1008,2.33,403,29.8\nS128,2026-05-31T00,27.9,84,1009,2.4,64,28.3\nS128,2026-05-31T01,29.2,78,1010,1.77,249,30.1\nS128,2026-05-31T02,27.9,82,1010,2.16,449,32.2\nS128,2026-05-31T03,29.6,76,1010,1.25,557,30.1\nS128,2026-05-31T04,31.3,69,1010,1.37,724,31.6\nS128,2026-05-31T05,32.1,65,1009,1.9,836,32.5\nS128,2026-05-31T06,31.1,70,1008,1.86,798,32\nS128,2026-05-31T07,29.2,77,1008,2.19,603,27.4\nS128,2026-05-31T08,30.2,72,1008,1.96,597,26.7\nS128,2026-05-31T09,30.2,72,1007,1.3,391,26.7\nS128,2026-06-04T00,28.1,84,1009,2.26,63,28.5\nS128,2026-06-04T01,29.4,80,1009,2.75,218,29.9\nS128,2026-06-04T02,29.5,78,1010,3.25,390,30.8\nS128,2026-06-04T03,30.6,71,1010,3.31,506,32.8\nS128,2026-06-04T04,31.8,66,1009,3.59,747,29.3\nS128,2026-06-04T05,32.4,65,1008,3.41,827,32.2\nS128,2026-06-04T06,32.6,61,1008,3.77,813,30.9\nS128,2026-06-04T07,32.9,58,1007,4.14,726,32.8\nS128,2026-06-04T08,31.8,60,1007,3.15,632,30.4\nS128,2026-06-04T09,31.8,62,1007,1.1,417,28.4\nS128,2026-06-08T00,27.1,92,1011,1.46,47,27.1\nS128,2026-06-08T01,28.4,82,1011,2.1,149,29.3\nS128,2026-06-08T02,28.8,80,1012,2.26,230,32.8\nS128,2026-06-08T03,28.1,85,1012,2.11,290,34.2\nS128,2026-06-08T04,29.8,79,1011,1.52,527,30.6\nS128,2026-06-08T05,30.6,73,1010,1.74,681,33.4\nS128,2026-06-08T06,31,62,1010,3.16,688,31.7\nS128,2026-06-08T07,28.8,77,1009,1.25,594,31.4\nS128,2026-06-08T08,29.4,75,1009,1.5,452,28.6\nS128,2026-06-08T09,29.1,74,1009,2.03,333,25.2\nS128,2026-06-12T00,24.6,96,1013,1.57,34,25.8\nS128,2026-06-12T01,25,97,1014,0.73,160,29.1\nS128,2026-06-12T02,24.8,96,1015,2.84,219,29.5\nS128,2026-06-12T03,25.2,94,1015,2.12,343,29.1\nS128,2026-06-12T04,26.3,90,1014,1.52,414,22.7\nS128,2026-06-12T05,28.1,79,1013,1.87,578,22.6\nS128,2026-06-12T06,26.9,86,1013,1.35,750,25.8\nS128,2026-06-12T07,27.2,81,1012,1.18,223,26\nS128,2026-06-12T08,27.9,74,1011,0.85,307,25.7\nS128,2026-06-12T09,27.9,73,1010,1.71,221,25.1\nS128,2026-06-16T00,25.4,95,1011,1.07,36,26.2\nS128,2026-06-16T01,26.2,93,1012,0.39,144,27.2\nS128,2026-06-16T02,27.9,84,1012,1.32,356,30.7\nS128,2026-06-16T03,29.5,74,1012,1.96,544,29.4\nS128,2026-06-16T04,30.2,71,1011,2.51,617,33.5\nS128,2026-06-16T05,30.7,68,1010,2.84,726,31.8\nS128,2026-06-16T06,31,62,1010,3.21,766,31.3\nS128,2026-06-16T07,30.7,63,1010,3.23,512,31.6\nS128,2026-06-16T08,29.9,67,1009,3.47,359,30\nS128,2026-06-16T09,29.8,68,1008,3.08,405,31.6\nS128,2026-06-20T00,26.1,93,1011,1.59,44,25.3\nS128,2026-06-20T01,26.8,87,1012,0.71,172,28.8\nS128,2026-06-20T02,28.3,81,1012,1.21,335,28.8\nS128,2026-06-20T03,26.6,86,1012,2.19,488,24.8\nS128,2026-06-20T04,27.7,82,1012,1.32,411,25.7\nS128,2026-06-20T05,29.2,76,1011,2.03,607,29.7\nS128,2026-06-20T06,30.3,66,1010,2.45,722,29.9\nS128,2026-06-20T07,30.6,66,1009,2.17,731,28.7\nS128,2026-06-20T08,30.6,65,1008,2.03,622,28.4\nS128,2026-06-20T09,30.1,66,1008,2.1,442,29.1\nS128,2026-06-24T00,24.3,99,1010,0.92,47,23.7\nS128,2026-06-24T01,24.9,99,1011,0.45,62,27\nS128,2026-06-24T02,26.5,91,1011,0.3,225,26.1\nS128,2026-06-24T03,28.9,79,1011,0.83,519,30.9\nS128,2026-06-24T04,30,74,1010,1.52,705,32.8\nS128,2026-06-24T05,27.1,84,1010,2.47,739,29.5\nS128,2026-06-24T06,30.2,71,1008,2.18,649,28.9\nS128,2026-06-24T07,27,85,1008,2.62,562,26.6\nS128,2026-06-24T08,27,87,1008,1.7,364,27\nS128,2026-06-24T09,28,83,1008,1.12,380,27.9\nS128,2026-06-28T00,26.2,93,1009,0.74,48,27.4\nS128,2026-06-28T01,28.5,83,1010,0.99,201,28.6\nS128,2026-06-28T02,30.1,71,1010,2.04,425,30.3\nS128,2026-06-28T03,30.8,67,1010,2.44,581,31.5\nS128,2026-06-28T04,31.2,65,1010,2.04,596,31\nS128,2026-06-28T05,31.6,64,1009,2.39,633,32.5\nS128,2026-06-28T06,31.5,64,1008,2.44,540,31.6\nS128,2026-06-28T07,31.9,62,1007,2.62,654,31.6\nS128,2026-06-28T08,31.2,63,1006,3.27,444,32.4\nS128,2026-06-28T09,30.7,64,1006,3.35,417,31.8\nS128,2026-07-02T00,24,98,1009,0.65,41,24.9\nS128,2026-07-02T01,25.3,95,1010,0.27,108,25.4\nS128,2026-07-02T02,27.4,86,1010,0.81,311,27.4\nS128,2026-07-02T05,29.3,75,1009,2.56,721,27.4\nS128,2026-07-02T06,28.9,74,1009,2.4,767,28.2\nS128,2026-07-02T07,29.4,72,1008,2.62,501,28.4\nS128,2026-07-02T08,29.3,70,1008,2.35,504,30.9\nS128,2026-07-02T09,29.2,71,1007,1.83,386,28.4\nS128,2026-07-06T00,25,95,1011,0.64,41,25\nS128,2026-07-06T01,26.5,92,1012,0.32,180,28.7\nS128,2026-07-06T02,27.6,84,1012,2.17,270,31.2\nS128,2026-07-06T03,29.2,77,1011,2.12,544,30.8\nS128,2026-07-06T04,30.3,72,1011,2.61,745,31.6\nS128,2026-07-06T05,30.8,68,1010,2.68,791,30.8\nS128,2026-07-06T06,30.8,67,1010,2.02,739,31.8\nS128,2026-07-06T07,30.9,66,1009,1.98,535,29.4\nS128,2026-07-06T08,29.3,73,1009,2.17,609,29.5\nS128,2026-07-06T09,29.4,77,1009,1.05,415,27.6\nS128,2026-07-10T00,27.2,85,1011,1.82,45,26.7\nS128,2026-07-10T01,28.7,76,1012,2.47,223,28.1\nS128,2026-07-10T02,28.2,78,1012,1.73,403,29.4\nS128,2026-07-10T03,30,68,1012,2.03,573,32.2\nS128,2026-07-10T04,31,63,1011,2.6,712,32.3\nS128,2026-07-10T05,31.4,62,1010,2.55,793,31.1\nS128,2026-07-10T06,31.7,60,1009,3.01,844,28.7\nS128,2026-07-10T07,31.6,60,1009,3.09,764,29.1\nS128,2026-07-10T08,31.3,60,1008,3.11,663,30.7\nS128,2026-07-10T09,30.8,62,1008,2.93,497,27.9\nS128,2026-07-14T00,27.1,85,1009,2.48,41,27.3\nS128,2026-07-14T01,28,79,1010,3.39,207,29.2\nS128,2026-07-14T02,29.2,73,1010,3.78,417,30.1\nS128,2026-07-14T03,30.3,67,1010,3.72,592,30.1\nS128,2026-07-14T04,30.8,64,1010,3.68,641,30.7\nS128,2026-07-14T05,31.2,63,1010,3.43,742,30.7\nS128,2026-07-14T06,32,58,1009,3.77,768,32.4\nS128,2026-07-14T07,31.7,58,1008,3.8,729,31.1\nS128,2026-07-14T08,31.3,59,1008,3.44,550,29.4\nS128,2026-07-14T09,30.7,60,1008,3.44,414,28.3\nS128,2026-07-18T00,27,86,1010,1.75,42,27.4\nS128,2026-07-18T01,28.6,78,1011,1.9,212,28.2\nS128,2026-07-18T02,29.5,73,1011,2.53,394,29.7\nS128,2026-07-18T03,30.1,68,1011,2.61,542,31.2\nS128,2026-07-18T04,31.1,63,1011,2.66,710,30.6\nS128,2026-07-18T05,31.7,60,1010,2.55,831,31\nS128,2026-07-18T06,32.5,58,1009,2.7,860,31.5\nS128,2026-07-18T07,32.3,56,1008,2.76,757,31.2\nS128,2026-07-18T08,31.8,56,1008,2.75,624,31.2\nS128,2026-07-18T09,30.9,61,1008,1.47,382,26.4\nS128,2026-07-22T00,27.4,80,1011,1.88,44,27\nS128,2026-07-22T01,28.9,74,1012,1.68,206,28.4\nS128,2026-07-22T02,29.6,66,1012,2.4,435,28.4\nS128,2026-07-22T03,30.3,66,1012,1.6,549,29.7\nS128,2026-07-22T04,30.2,68,1012,1.12,564,24.2\nS128,2026-07-22T05,30.5,67,1011,1.81,682,24.2\nS128,2026-07-22T06,27.6,78,1012,3.05,586,24.7\nS128,2026-07-22T07,27.7,73,1011,3.31,516,25.8\nS128,2026-07-22T08,28,76,1010,2.25,449,28.3\nS128,2026-07-22T09,28.3,74,1010,2.02,440,27.1\nS128,2026-07-26T00,24.4,97,1009,0.88,38,25.9\nS128,2026-07-26T01,25.5,95,1010,2.37,138,24.1\nS128,2026-07-26T02,25.9,93,1010,0.67,223,26.7\nS128,2026-07-26T03,27.3,86,1010,1.85,374,28.3\nS128,2026-07-26T04,28.4,78,1009,3.06,619,27.8\nS128,2026-07-26T05,27.8,84,1009,1.83,587,25.3\nS128,2026-07-26T06,27.4,79,1009,2.87,500,27.4\nS128,2026-07-26T07,27.9,75,1008,3.41,416,26.1\nS128,2026-07-26T08,28.2,74,1008,3.19,553,28\nS128,2026-07-26T09,28.3,76,1007,2.21,369,30.2\nS129,2026-04-01T00,26.6,88,1009,2.17,54,26.8\nS129,2026-04-01T01,28.1,79,1010,2.41,265,29.2\nS129,2026-04-01T02,29.4,70,1010,2.29,507,29.9\nS129,2026-04-01T03,30.6,64,1011,2.04,714,30.4\nS129,2026-04-01T04,31.7,58,1010,1.92,892,29.9\nS129,2026-04-01T05,32.2,55,1009,2.11,919,27.6\nS129,2026-04-01T06,32.3,53,1008,2.3,941,26.6\nS129,2026-04-01T07,32,54,1007,2.95,829,31.1\nS129,2026-04-01T08,31.9,54,1006,3.03,672,30.2\nS129,2026-04-01T09,31.7,54,1006,3.15,506,30.4\nS129,2026-04-05T00,27,85,1008,2.15,56,27.6\nS129,2026-04-05T01,28.5,75,1008,0.5,265,28.8\nS129,2026-04-05T02,29.9,69,1009,1.38,507,28\nS129,2026-04-05T03,31.3,61,1009,0.62,681,30.6\nS129,2026-04-05T04,31.8,59,1009,1.52,829,30.9\nS129,2026-04-05T05,31.6,61,1008,3.19,677,31.3\nS129,2026-04-05T06,31.6,56,1007,3.74,808,30.7\nS129,2026-04-05T07,31.2,54,1006,2.79,730,31.3\nS129,2026-04-05T08,31.4,54,1005,2.4,576,29\nS129,2026-04-05T09,30.9,60,1005,2.62,440,28.1\nS129,2026-04-09T00,26.4,89,1010,1.1,54,27.4\nS129,2026-04-09T01,26.1,92,1011,1.71,180,26.7\nS129,2026-04-09T02,27.6,85,1012,1.6,399,27.4\nS129,2026-04-09T03,28.8,79,1012,1.25,594,27.1\nS129,2026-04-09T04,29.4,74,1012,0.89,702,30.9\nS129,2026-04-09T05,30.2,71,1010,1.11,820,28.3\nS129,2026-04-09T06,30,76,1010,2.02,852,27.6\nS129,2026-04-09T07,27.4,86,1009,2.2,697,28\nS129,2026-04-09T08,28,83,1008,1.61,395,27.8\nS129,2026-04-09T09,28.4,81,1008,1.65,380,28.3\nS129,2026-04-13T00,27.8,91,1009,1.27,68,27.4\nS129,2026-04-13T01,28.8,83,1010,2.23,261,29.8\nS129,2026-04-13T02,29.8,75,1010,3.18,480,30.4\nS129,2026-04-13T03,30.3,72,1010,3.76,678,30.4\nS129,2026-04-13T04,30.5,71,1010,2.55,759,31.1\nS129,2026-04-13T05,30.8,68,1009,2.53,912,30.8\nS129,2026-04-13T06,30.5,66,1008,3.75,860,31\nS129,2026-04-13T07,30.9,68,1006,3.21,800,28.2\nS129,2026-04-13T08,31.1,67,1006,2.89,712,28.4\nS129,2026-04-13T09,30,68,1006,4.19,446,29.5\nS129,2026-04-17T00,28.6,74,1008,1.78,67,28.1\nS129,2026-04-17T01,29.4,70,1009,1.62,283,29.2\nS129,2026-04-17T02,30.3,67,1010,2.28,499,29\nS129,2026-04-17T03,30.8,65,1010,3.16,694,30.9\nS129,2026-04-17T04,31.1,66,1010,3.29,843,31.1\nS129,2026-04-17T05,31,65,1009,2.74,857,30\nS129,2026-04-17T06,29.8,68,1008,3.5,845,31.9\nS129,2026-04-17T07,30.5,65,1007,2.33,770,30.7\nS129,2026-04-17T08,30.9,63,1006,1.27,675,28.8\nS129,2026-04-17T09,30.8,61,1005,1.27,456,27.8\nS129,2026-04-21T00,24.8,93,1008,1.38,51,26.7\nS129,2026-04-21T01,26.5,85,1009,1.05,172,27.5\nS129,2026-04-21T02,27.8,76,1009,0.95,383,28.5\nS129,2026-04-21T03,29.7,69,1009,1.03,620,29.6\nS129,2026-04-21T04,31.1,62,1009,0.11,824,26.3\nS129,2026-04-21T05,31.3,62,1008,1.11,900,26.7\nS129,2026-04-21T06,26.1,87,1008,1.79,759,26.6\nS129,2026-04-21T07,28.1,77,1006,2.62,382,25.5\nS129,2026-04-21T08,28.2,76,1007,2.33,582,24.9\nS129,2026-04-21T09,26.2,81,1006,2.13,94,24.6\nS129,2026-04-25T00,27.9,88,1008,2.1,74,26.9\nS129,2026-04-25T01,29.2,80,1008,1.66,288,28.9\nS129,2026-04-25T02,30.3,72,1009,2.48,516,30.6\nS129,2026-04-25T03,30.5,70,1009,2.62,660,30.5\nS129,2026-04-25T04,30.4,69,1009,3.1,734,31.6\nS129,2026-04-25T05,31.2,67,1008,2.46,823,32.6\nS129,2026-04-25T06,32.2,61,1007,3.55,922,31.8\nS129,2026-04-25T07,31.8,62,1006,3.89,778,32.2\nS129,2026-04-25T08,31.3,65,1005,3.92,666,31.5\nS129,2026-04-25T09,30.2,68,1006,3.15,508,29.9\nS129,2026-04-29T00,27.8,91,1008,1.53,54,27.2\nS129,2026-04-29T01,27.6,84,1009,2.4,273,29.2\nS129,2026-04-29T02,28.8,80,1010,2.25,418,29.5\nS129,2026-04-29T03,30,75,1009,2.48,637,31.1\nS129,2026-04-29T04,30.6,70,1009,2.64,777,31.1\nS129,2026-04-29T05,31.3,67,1008,2.41,930,31\nS129,2026-04-29T06,32.1,60,1007,2.52,889,30.4\nS129,2026-04-29T07,32.4,58,1006,2.31,844,30.4\nS129,2026-04-29T08,32.1,58,1005,2.7,676,31.1\nS129,2026-04-29T09,31.6,58,1005,2.65,486,28.7\nS129,2026-05-03T00,27.1,88,1007,2.13,55,26.7\nS129,2026-05-03T01,28.6,78,1008,1.64,242,27.8\nS129,2026-05-03T02,29.8,72,1009,1.85,437,30.4\nS129,2026-05-03T03,30.6,70,1009,1.57,575,31.5\nS129,2026-05-03T04,31.4,67,1009,1.6,738,32\nS129,2026-05-03T05,31.9,64,1008,2.1,812,28.5\nS129,2026-05-03T06,31.8,60,1007,2.35,701,27.4\nS129,2026-05-03T07,28.1,79,1007,3.65,527,27\nS129,2026-05-03T08,27.3,85,1006,0.43,335,26.3\nS129,2026-05-03T09,28.1,79,1005,1.5,279,26.1\nS129,2026-05-07T00,27,92,1007,0.87,52,26.6\nS129,2026-05-07T01,28,87,1008,1,189,28.6\nS129,2026-05-07T02,28.3,82,1008,1.61,335,28.8\nS129,2026-05-07T03,29.1,77,1008,1.57,552,29.6\nS129,2026-05-07T04,29.8,74,1008,2.11,759,30.3\nS129,2026-05-07T05,29.4,77,1007,2.2,745,31.2\nS129,2026-05-07T06,29.9,75,1006,1.51,676,29.8\nS129,2026-05-07T07,28.8,79,1005,2.22,564,32.4\nS129,2026-05-07T08,28.8,78,1004,1.93,378,31.9\nS129,2026-05-07T09,28.9,77,1003,1.51,395,28.9\nS129,2026-05-11T00,27,90,1008,0.85,65,26.9\nS129,2026-05-11T01,28.6,83,1009,0.79,241,28.2\nS129,2026-05-11T02,29.8,75,1009,0,464,30.9\nS129,2026-05-11T03,30.7,68,1009,0.87,647,30.8\nS129,2026-05-11T04,31.1,66,1009,1.45,729,31.6\nS129,2026-05-11T05,31.3,65,1008,2.08,839,30.8\nS129,2026-05-11T06,29.8,71,1007,1.7,748,28.5\nS129,2026-05-11T07,30.5,70,1006,2.59,696,29.4\nS129,2026-05-11T08,30.8,70,1005,2.04,629,28\nS129,2026-05-11T09,30.3,71,1004,1.28,385,28.4\nS129,2026-05-15T00,25.6,97,1008,1.42,51,26.1\nS129,2026-05-15T01,25.4,99,1008,2.58,64,27.1\nS129,2026-05-15T02,25.5,95,1009,0.96,123,25.2\nS129,2026-05-15T03,25.7,88,1009,1.52,171,24.4\nS129,2026-05-15T04,25.4,95,1009,2,121,24.5\nS129,2026-05-15T05,25.5,95,1008,1.88,116,25.3\nS129,2026-05-15T06,26.3,90,1007,3.59,213,25.6\nS129,2026-05-15T07,27.9,80,1005,3.78,553,27.3\nS129,2026-05-15T08,28.2,77,1005,2.99,454,27\nS129,2026-05-15T09,28.5,74,1005,2.76,444,26.7\nS129,2026-05-19T00,27.4,90,1008,0.89,62,26.2\nS129,2026-05-19T01,28.9,82,1008,0.67,241,27.9\nS129,2026-05-19T02,29.8,78,1008,0.86,444,30.7\nS129,2026-05-19T06,31.2,73,1006,2.3,788,29.9\nS129,2026-05-19T07,30.1,80,1006,0.49,693,32.1\nS129,2026-05-19T08,30,78,1005,1.45,492,28.9\nS129,2026-05-19T09,30.3,76,1004,0.58,466,27.4\nS129,2026-05-23T00,28.6,83,1010,1.06,65,27.3\nS129,2026-05-23T01,29.6,76,1011,1.71,249,29\nS129,2026-05-23T02,30.1,74,1011,1.82,467,28.7\nS129,2026-05-23T03,30.5,72,1011,1.67,608,30.6\nS129,2026-05-23T04,29.9,73,1010,2.27,707,31.3\nS129,2026-05-23T05,30.3,71,1010,2.71,762,30.3\nS129,2026-05-23T06,28.5,81,1009,4.01,477,27.7\nS129,2026-05-23T07,29.7,77,1008,2.3,681,25.7\nS129,2026-05-23T08,30,74,1008,1.64,598,27\nS129,2026-05-23T09,30,74,1008,1.35,422,27.3\nS129,2026-05-27T00,26.9,88,1011,1.8,48,26.4\nS129,2026-05-27T01,28.2,83,1011,1.61,254,28.6\nS129,2026-05-27T02,29.5,76,1011,0.87,465,29.9\nS129,2026-05-27T03,30.2,73,1011,2.09,641,30.4\nS129,2026-05-27T04,30.8,70,1011,1.99,797,31\nS129,2026-05-27T05,31.2,68,1010,1.43,681,31.5\nS129,2026-05-27T06,31.3,64,1009,3.71,666,31.1\nS129,2026-05-27T07,32,59,1008,3.29,676,30.5\nS129,2026-05-27T08,31.3,61,1008,3.85,621,29.7\nS129,2026-05-27T09,30.3,69,1008,3.33,422,29.1\nS129,2026-05-31T00,28.5,79,1009,3.31,65,27.4\nS129,2026-05-31T01,29.1,77,1009,2.23,253,28.7\nS129,2026-05-31T02,28.9,79,1010,2.17,454,31\nS129,2026-05-31T03,29.3,77,1010,0.81,562,30.6\nS129,2026-05-31T04,30.7,71,1009,1.2,728,32.2\nS129,2026-05-31T05,31.4,68,1009,1.51,837,31.5\nS129,2026-05-31T06,29.9,73,1008,1.3,762,31.9\nS129,2026-05-31T07,30.1,74,1008,2.2,611,28\nS129,2026-05-31T08,30.2,72,1007,2.02,605,26.8\nS129,2026-05-31T09,30,72,1007,1.08,389,27.1\nS129,2026-06-04T00,28.8,77,1008,3.09,63,27.8\nS129,2026-06-04T01,29.6,78,1009,3.56,212,29\nS129,2026-06-04T02,30,72,1009,4.16,389,30.3\nS129,2026-06-04T03,30.7,69,1009,3.99,518,30.8\nS129,2026-06-04T04,31.8,65,1008,4.27,734,31.8\nS129,2026-06-04T05,32.3,63,1008,3.67,829,32\nS129,2026-06-04T06,32.6,60,1007,3.74,788,32.4\nS129,2026-06-04T07,32.8,58,1006,4.63,735,32.4\nS129,2026-06-04T08,32.5,57,1006,3.4,621,29.8\nS129,2026-06-04T09,32.2,59,1006,0.87,416,29.9\nS129,2026-06-08T00,28.1,86,1010,1.69,47,27.7\nS129,2026-06-08T01,29,77,1011,3,155,28.6\nS129,2026-06-08T02,28.4,81,1011,2.72,192,31.2\nS129,2026-06-08T03,28.5,83,1011,2.21,291,31.7\nS129,2026-06-08T04,30,75,1010,1.91,583,31.8\nS129,2026-06-08T05,30.6,69,1009,2.04,682,32.6\nS129,2026-06-08T06,31.2,61,1009,3.6,730,30.7\nS129,2026-06-08T07,28.4,78,1008,1.06,556,31.3\nS129,2026-06-08T08,29.4,72,1008,2.17,455,29.8\nS129,2026-06-08T09,28.9,73,1008,2.57,322,24.8\nS129,2026-06-12T00,25.7,95,1012,1.58,31,26.7\nS129,2026-06-12T01,25,95,1014,0.52,155,28.5\nS129,2026-06-12T02,25,96,1014,2.71,226,30.2\nS129,2026-06-12T03,25.1,96,1014,2.26,402,29.7\nS129,2026-06-12T04,26,92,1014,1.31,388,23.5\nS129,2026-06-12T05,27.9,79,1013,1.56,605,23.3\nS129,2026-06-12T06,27.3,83,1013,2,701,24.8\nS129,2026-06-12T07,27.2,80,1012,1.5,245,25.7\nS129,2026-06-12T08,27.8,74,1010,0.64,323,25.9\nS129,2026-06-12T09,28,71,1010,1.62,272,25.4\nS129,2026-06-16T00,25.6,93,1011,1.45,34,26.4\nS129,2026-06-16T01,26.5,91,1011,1.06,132,27.2\nS129,2026-06-16T02,28,81,1011,1.59,352,29.5\nS129,2026-06-16T03,29.3,73,1011,2.13,547,28.4\nS129,2026-06-16T04,29.8,72,1011,3.05,621,30.5\nS129,2026-06-16T05,30.2,70,1010,3.48,723,29.7\nS129,2026-06-16T06,30.7,63,1010,3.94,763,30.2\nS129,2026-06-16T07,30.5,64,1009,3.9,474,29.3\nS129,2026-06-16T08,29.9,68,1008,4.37,381,28.2\nS129,2026-06-16T09,29.7,69,1008,3.86,406,28.9\nS129,2026-06-20T00,27.9,81,1010,0.53,43,26.3\nS129,2026-06-20T01,27.9,80,1011,1.45,195,27.7\nS129,2026-06-20T02,29.1,75,1011,1.27,362,28.3\nS129,2026-06-20T03,28.3,76,1012,2.97,534,25.8\nS129,2026-06-20T04,28.1,78,1011,1.56,433,27.7\nS129,2026-06-20T05,29.4,72,1011,2.42,666,27.8\nS129,2026-06-20T06,30.7,63,1009,3.01,745,31.3\nS129,2026-06-20T07,30.7,63,1008,2.62,744,30\nS129,2026-06-20T08,30.8,61,1008,2.25,628,29.2\nS129,2026-06-20T09,30.3,62,1007,2.09,446,29.3\nS129,2026-06-24T00,25,97,1010,0.9,48,25.8\nS129,2026-06-24T01,25.7,97,1010,0.47,60,25.9\nS129,2026-06-24T02,26.9,90,1010,0.72,237,30.5\nS129,2026-06-24T03,28.7,80,1010,1.14,556,30.6\nS129,2026-06-24T04,29.5,75,1010,1.48,733,28.1\nS129,2026-06-24T05,28.4,80,1009,2.41,712,28.5\nS129,2026-06-24T06,29.7,70,1008,2.59,661,31.4\nS129,2026-06-24T07,28.2,79,1008,2.53,566,28.1\nS129,2026-06-24T08,27.7,82,1008,2.66,422,27.6\nS129,2026-06-24T09,28.1,81,1007,1.24,384,28.6\nS129,2026-06-28T00,27.6,84,1008,0.69,48,27.2\nS129,2026-06-28T01,29,77,1009,1.57,200,28.3\nS129,2026-06-28T02,29.8,72,1009,2.42,421,29.7\nS129,2026-06-28T03,30.4,69,1010,2.61,590,29.8\nS129,2026-06-28T04,30.9,67,1009,2.3,611,30.1\nS129,2026-06-28T05,31.3,63,1008,2.62,614,30.2\nS129,2026-06-28T06,31.3,63,1008,2.57,591,30\nS129,2026-06-28T07,31.6,60,1007,2.72,605,30.1\nS129,2026-06-28T08,31,62,1006,3.74,467,30.4\nS129,2026-06-28T09,30.6,63,1005,4.39,405,29.3\nS129,2026-07-02T00,24.8,96,1009,0.64,41,25.2\nS129,2026-07-02T01,26,93,1010,0.65,108,25.9\nS129,2026-07-02T02,27.7,84,1010,1.39,335,28.2\nS129,2026-07-02T03,28.6,76,1010,2.41,527,27.6\nS129,2026-07-02T04,28.9,74,1009,2.93,588,28.1\nS129,2026-07-02T05,29.3,72,1009,3.31,734,28.2\nS129,2026-07-02T06,29,73,1008,3.05,741,29.1\nS129,2026-07-02T07,29.4,70,1008,3.02,546,28.8\nS129,2026-07-02T08,29.6,68,1007,2.68,549,29\nS129,2026-07-02T09,29.3,70,1007,2.16,417,27.8\nS129,2026-07-06T00,26,89,1010,0.81,41,25.7\nS129,2026-07-06T01,27,87,1011,1.36,175,27.3\nS129,2026-07-06T02,27.6,81,1011,2.34,275,28.8\nS129,2026-07-06T03,29.1,74,1011,2.3,574,29.7\nS129,2026-07-06T04,29.9,71,1010,3,742,29.2\nS129,2026-07-06T05,30.4,68,1010,3.15,778,30.5\nS129,2026-07-06T06,31.4,64,1009,2.51,780,30.6\nS129,2026-07-06T07,31.2,62,1009,3.1,567,29.2\nS129,2026-07-06T08,30.7,63,1008,2.74,582,30.1\nS129,2026-07-06T09,30.3,64,1008,1.75,422,27.9\nS129,2026-07-10T00,28.3,77,1010,3.29,45,26.7\nS129,2026-07-10T01,29,74,1011,3.69,221,27.7\nS129,2026-07-10T02,27.9,79,1012,2.52,401,28.7\nS129,2026-07-10T03,29.6,68,1011,2.12,549,30.7\nS129,2026-07-10T04,30.9,61,1010,2.66,717,30.3\nS129,2026-07-10T05,31.3,59,1009,2.46,773,31.4\nS129,2026-07-10T06,31.7,58,1009,2.92,850,30.2\nS129,2026-07-10T07,31.7,58,1008,3.18,756,30.4\nS129,2026-07-10T08,31.5,58,1007,3.48,659,29.7\nS129,2026-07-10T09,31.1,59,1007,3.49,496,28.3\nS129,2026-07-14T00,27.8,79,1009,3.59,42,26.9\nS129,2026-07-14T01,28.2,77,1010,4.59,213,27.5\nS129,2026-07-14T02,29.2,72,1010,4.74,403,29.2\nS129,2026-07-14T03,30.3,66,1010,4.61,578,29.8\nS129,2026-07-14T04,30.7,63,1010,4.45,638,30.6\nS129,2026-07-14T05,31.1,61,1009,4.05,725,29.9\nS129,2026-07-14T06,32.2,56,1008,4.19,781,29\nS129,2026-07-14T07,31.7,57,1008,4.54,739,28.2\nS129,2026-07-14T08,31.4,57,1008,4.44,586,27.6\nS129,2026-07-14T09,30.8,59,1007,4.53,413,28.2\nS129,2026-07-18T00,28.1,79,1010,2.55,43,26.7\nS129,2026-07-18T01,28.9,74,1011,2.86,212,27.5\nS129,2026-07-18T02,29.6,70,1011,3.31,382,29.2\nS129,2026-07-18T03,30.2,66,1011,3.17,535,29.5\nS129,2026-07-18T04,31.1,61,1010,3.22,722,29.7\nS129,2026-07-18T05,31.8,57,1009,3.27,833,29.5\nS129,2026-07-18T06,32.8,53,1009,3.7,859,30.5\nS129,2026-07-18T07,32.4,53,1007,4.18,756,31\nS129,2026-07-18T08,32.3,53,1007,3.68,644,29.4\nS129,2026-07-18T09,30.7,60,1007,3.12,423,26.8\nS129,2026-07-22T00,28.6,72,1010,2.93,45,26.7\nS129,2026-07-22T01,29.5,67,1011,2.78,207,27.5\nS129,2026-07-22T02,30.2,63,1012,2.62,432,29.6\nS129,2026-07-22T03,30.7,61,1011,2.28,521,29.2\nS129,2026-07-22T04,31.2,60,1011,1.49,634,28.6\nS129,2026-07-22T05,30.5,61,1011,2.57,700,24.3\nS129,2026-07-22T06,27.8,75,1011,3.71,587,24.6\nS129,2026-07-22T07,28.1,74,1010,3.83,549,25.3\nS129,2026-07-22T08,28.8,69,1009,3,472,26.5\nS129,2026-07-22T09,28.8,70,1009,2.31,445,26.3\nS129,2026-07-26T00,24.9,95,1008,0.91,37,26.6\nS129,2026-07-26T01,25.6,93,1009,2.44,145,25.1\nS129,2026-07-26T03,27.4,83,1009,2.25,418,28.2\nS129,2026-07-26T04,28.4,76,1009,3.55,614,28.2\nS129,2026-07-26T05,28.4,79,1008,1.96,583,26.3\nS129,2026-07-26T06,27.1,81,1008,2.92,521,27.1\nS129,2026-07-26T07,28.7,70,1007,3.83,477,26.8\nS129,2026-07-26T08,29,70,1007,3.66,484,28.3\nS129,2026-07-26T09,28.8,72,1006,2.89,416,28.5\nS130,2026-04-01T00,25.7,94,1010,1.57,51,25.9\nS130,2026-04-01T01,27.7,83,1010,2.05,257,28.8\nS130,2026-04-01T02,29.3,72,1011,2.4,496,29.3\nS130,2026-04-01T03,30.6,65,1011,2.45,704,30.6\nS130,2026-04-01T04,31.6,62,1011,2.47,879,31\nS130,2026-04-01T05,32.4,59,1010,2.45,963,29.4\nS130,2026-04-01T06,32.5,56,1009,2.33,899,29.2\nS130,2026-04-01T07,32.5,55,1007,3.21,804,29.2\nS130,2026-04-01T08,31.5,58,1006,4.11,625,28.9\nS130,2026-04-01T09,29.5,66,1006,2.33,398,28\nS130,2026-04-05T00,26.8,86,1008,1.84,57,26.4\nS130,2026-04-05T01,28.6,76,1009,0.85,263,29.1\nS130,2026-04-05T02,30.4,65,1009,0.78,497,30.5\nS130,2026-04-05T03,31.2,61,1010,2.23,675,29.9\nS130,2026-04-05T04,31.4,63,1009,2.06,663,30.6\nS130,2026-04-05T05,32.1,60,1008,2.03,753,30.3\nS130,2026-04-05T06,32.9,54,1008,3.19,727,29.9\nS130,2026-04-05T07,32.1,56,1007,1.9,752,29.2\nS130,2026-04-05T08,31.4,57,1006,3.18,628,29.4\nS130,2026-04-05T09,29.8,70,1006,2.42,458,27.8\nS130,2026-04-09T00,25.1,96,1011,1.3,55,25.9\nS130,2026-04-09T01,26.3,91,1012,1.28,163,27.3\nS130,2026-04-09T02,27.7,86,1012,0.82,434,29\nS130,2026-04-09T03,28.5,83,1013,1.07,601,28.1\nS130,2026-04-09T04,29.4,80,1012,0.95,755,28.5\nS130,2026-04-09T05,30.3,76,1011,0.45,826,29.4\nS130,2026-04-09T06,30.1,74,1010,2.18,858,28.7\nS130,2026-04-09T07,28.9,79,1009,2.52,788,28\nS130,2026-04-09T08,28.6,84,1008,1.74,573,28\nS130,2026-04-09T09,28.3,83,1008,1.87,359,28.5\nS130,2026-04-13T00,27.2,93,1010,1.57,66,27.2\nS130,2026-04-13T01,28.9,84,1011,2.53,266,29.8\nS130,2026-04-13T02,29.9,77,1011,3.23,519,29.8\nS130,2026-04-13T03,30.7,71,1011,3.37,719,29.6\nS130,2026-04-13T04,30.8,71,1010,2.72,668,29.9\nS130,2026-04-13T05,31.4,68,1009,2.09,862,31.1\nS130,2026-04-13T06,31.3,64,1008,2.93,934,31.5\nS130,2026-04-13T07,31.9,62,1007,2.35,859,29.4\nS130,2026-04-13T08,31,67,1007,2.86,685,29\nS130,2026-04-13T09,30.1,71,1007,2.49,450,28.5\nS130,2026-04-17T00,26.7,87,1009,1.95,63,26.9\nS130,2026-04-17T01,28.4,79,1010,1.27,259,29.3\nS130,2026-04-17T02,30.2,69,1010,2.66,521,29.3\nS130,2026-04-17T03,30.6,68,1010,3.32,692,29.9\nS130,2026-04-17T04,30.7,68,1010,3.18,846,29.4\nS130,2026-04-17T05,31.6,63,1009,3,885,30.4\nS130,2026-04-17T06,29.1,71,1009,4.11,871,27.7\nS130,2026-04-17T07,30.4,63,1008,3.49,815,30.3\nS130,2026-04-17T08,30.4,66,1007,1.75,681,29\nS130,2026-04-17T09,30.5,64,1006,1.22,460,28.3\nS130,2026-04-21T00,24.4,96,1008,0.81,55,26.1\nS130,2026-04-21T01,25.5,88,1010,2.03,138,27.4\nS130,2026-04-21T02,26.3,85,1010,0.97,233,28.9\nS130,2026-04-21T03,28.3,78,1010,1.04,459,30.1\nS130,2026-04-21T04,29.7,73,1010,1.16,643,28.1\nS130,2026-04-21T05,30,71,1009,1.47,556,25.9\nS130,2026-04-21T06,25.7,91,1008,0.14,450,27.4\nS130,2026-04-21T07,26.6,88,1007,1.5,233,28.2\nS130,2026-04-21T08,27.6,82,1007,0.81,548,24.9\nS130,2026-04-21T09,26.6,86,1007,0.73,206,24.7\nS130,2026-04-25T00,26.7,92,1008,1.82,67,26.9\nS130,2026-04-25T01,28.7,84,1009,1.25,283,29.8\nS130,2026-04-25T02,30.4,73,1010,2.02,509,30.7\nS130,2026-04-25T03,31.1,71,1010,2.59,704,31.4\nS130,2026-04-25T04,31.2,71,1009,3.03,781,31.9\nS130,2026-04-25T05,30.3,72,1009,2.3,746,33\nS130,2026-04-25T06,32.7,65,1007,2.12,907,32.2\nS130,2026-04-25T07,32.2,65,1006,2.75,818,32.1\nS130,2026-04-25T08,30.9,69,1006,3.65,644,31.1\nS130,2026-04-25T09,30,70,1007,2.45,451,28.3\nS130,2026-04-29T00,27.1,92,1008,1.38,62,27.2\nS130,2026-04-29T01,28.5,83,1009,2.38,269,30\nS130,2026-04-29T02,28.5,80,1010,2.22,366,31.1\nS130,2026-04-29T03,30,77,1010,2.07,623,32\nS130,2026-04-29T04,31,73,1009,2.56,782,32.5\nS130,2026-04-29T05,31.6,68,1008,2.92,912,31.9\nS130,2026-04-29T06,32,62,1008,3.03,876,31.7\nS130,2026-04-29T07,32,60,1006,2.8,823,30.3\nS130,2026-04-29T08,31.4,63,1006,2.65,639,29.8\nS130,2026-04-29T09,30.6,68,1006,1.53,386,28.8\nS130,2026-05-03T00,26.6,88,1008,0.78,47,26.3\nS130,2026-05-03T01,28.3,82,1009,1.55,258,30.1\nS130,2026-05-03T02,29.4,78,1009,1.14,448,31.5\nS130,2026-05-03T03,30.4,75,1010,0.91,627,30.9\nS130,2026-05-03T04,31.2,72,1009,0.35,702,32.4\nS130,2026-05-03T05,31,72,1008,1.15,806,30.6\nS130,2026-05-03T06,30.1,75,1008,2.12,669,27.7\nS130,2026-05-03T07,26.3,92,1007,1.52,460,24.8\nS130,2026-05-03T08,26.7,87,1007,1.57,209,24.3\nS130,2026-05-03T09,26.2,90,1006,1.57,170,25\nS130,2026-05-07T00,26,96,1008,0.47,53,26.2\nS130,2026-05-07T01,27.4,92,1008,1.15,182,29.2\nS130,2026-05-07T02,28.4,84,1008,1.68,343,29.8\nS130,2026-05-07T03,29.1,80,1008,1.98,511,30.2\nS130,2026-05-07T04,29.5,77,1008,2.84,759,30.3\nS130,2026-05-07T05,28.7,81,1008,2.7,721,30.6\nS130,2026-05-07T06,30.4,75,1007,1.89,720,30.7\nS130,2026-05-07T07,28,84,1006,2.44,580,30.8\nS130,2026-05-07T08,28,84,1005,1.28,364,30.8\nS130,2026-05-07T09,28.7,80,1004,1.86,331,28.9\nS130,2026-05-11T00,26.2,94,1008,0.94,62,27.4\nS130,2026-05-11T01,28.6,85,1010,0.4,252,30.4\nS130,2026-05-11T02,29.8,76,1010,0.35,450,29.5\nS130,2026-05-11T03,30.5,71,1010,1.9,673,29.3\nS130,2026-05-11T04,30.9,71,1009,1.8,793,28.8\nS130,2026-05-11T05,31.1,71,1008,2.28,879,29\nS130,2026-05-11T06,30.4,70,1008,0.89,756,30.8\nS130,2026-05-11T07,30.7,68,1007,1.94,674,30.5\nS130,2026-05-11T08,30.1,71,1005,1.52,547,29.7\nS130,2026-05-11T09,30.1,73,1005,1.16,450,27.5\nS130,2026-05-15T00,24.3,98,1008,1.64,40,26.3\nS130,2026-05-15T01,24.6,98,1009,1.68,48,25.3\nS130,2026-05-15T02,25.3,95,1010,0.47,89,25.4\nS130,2026-05-15T03,25,96,1010,1.86,154,25.2\nS130,2026-05-15T04,25.1,95,1010,1.14,119,25.3\nS130,2026-05-15T05,25.2,96,1008,0.7,46,25.7\nS130,2026-05-15T06,26.1,94,1008,3.62,186,25.5\nS130,2026-05-15T07,26.9,82,1006,3.59,299,26.7\nS130,2026-05-15T08,28.2,75,1006,2.93,568,26.9\nS130,2026-05-15T09,28.2,73,1005,2.95,449,26\nS130,2026-05-19T00,26.7,95,1008,0.49,66,26.9\nS130,2026-05-19T01,28.9,85,1009,0.51,245,29.8\nS130,2026-05-19T02,29.9,79,1009,0.71,366,30.9\nS130,2026-05-19T03,30.2,77,1009,0.97,351,30.1\nS130,2026-05-19T04,30.4,77,1008,1.12,400,31.4\nS130,2026-05-19T05,30.8,74,1008,1.24,532,31.2\nS130,2026-05-19T06,29.7,80,1007,2.26,743,30.9\nS130,2026-05-19T07,29.6,83,1006,1.2,617,30.7\nS130,2026-05-19T08,29.1,84,1005,1.24,503,29.8\nS130,2026-05-19T09,29.5,82,1005,0.97,411,28.7\nS130,2026-05-23T00,27.3,90,1011,1.17,61,27.5\nS130,2026-05-23T01,29.4,81,1011,1.3,221,30.3\nS130,2026-05-23T02,30.7,71,1012,1.52,469,29\nS130,2026-05-23T03,31,67,1012,2.08,569,28.9\nS130,2026-05-23T04,31.5,67,1011,1.85,771,31.6\nS130,2026-05-23T05,31.4,67,1010,2.14,832,30.8\nS130,2026-05-23T06,31,62,1010,1.65,691,28.9\nS130,2026-05-23T07,29.5,74,1009,2.61,545,26.1\nS130,2026-05-23T08,30.6,69,1009,1.39,609,26.3\nS130,2026-05-23T09,30.5,68,1008,0.59,364,27.3\nS130,2026-05-27T00,26.5,84,1011,1.61,58,25\nS130,2026-05-27T01,28.4,76,1011,1.39,245,27.2\nS130,2026-05-27T02,30.4,66,1012,0.81,455,29.6\nS130,2026-05-27T03,31.6,61,1012,2,617,30.6\nS130,2026-05-27T04,32.3,59,1011,1.93,775,29.9\nS130,2026-05-27T05,32.9,56,1010,2.44,858,30.6\nS130,2026-05-27T06,33,53,1010,3.67,810,30.9\nS130,2026-05-27T07,33,55,1009,3.93,761,30.2\nS130,2026-05-27T08,32.4,56,1009,3.24,600,28.9\nS130,2026-05-27T09,31,63,1008,2.56,393,28.6\nS130,2026-05-31T00,28.1,82,1010,2.77,61,28.2\nS130,2026-05-31T01,29.3,75,1010,2.19,236,30.6\nS130,2026-05-31T02,28.2,78,1010,1.28,433,30.3\nS130,2026-05-31T03,30,71,1010,0.93,548,29.9\nS130,2026-05-31T04,31.2,67,1010,1.93,728,31.1\nS130,2026-05-31T05,32,64,1009,2.4,840,31.5\nS130,2026-05-31T06,31.3,65,1008,2.59,847,31\nS130,2026-05-31T07,30.1,71,1008,1.45,591,27.9\nS130,2026-05-31T08,30.1,71,1008,1.93,579,27.8\nS130,2026-05-31T09,30.5,67,1008,2.64,413,27.8\nS130,2026-06-04T00,29.6,75,1009,3.2,59,28.5\nS130,2026-06-04T01,30,72,1009,3.57,200,29.5\nS130,2026-06-04T02,30.3,69,1010,3.81,364,30.2\nS130,2026-06-04T03,31.3,65,1010,4.25,490,29.8\nS130,2026-06-04T04,32.4,62,1009,4.55,749,29.7\nS130,2026-06-04T05,33.1,58,1009,4.43,835,30.6\nS130,2026-06-04T06,33.9,53,1008,4.75,838,29.3\nS130,2026-06-04T07,33.7,53,1007,4.78,711,31.4\nS130,2026-06-04T08,33.4,54,1007,3.68,631,29.7\nS130,2026-06-04T09,32.7,56,1007,2.38,395,28.2\nS130,2026-06-08T00,28.1,80,1011,2.39,43,27.7\nS130,2026-06-08T01,29,77,1012,2.62,135,28.2\nS130,2026-06-08T02,29.6,74,1012,3.05,291,29.9\nS130,2026-06-08T03,28.9,78,1012,2.83,265,30.6\nS130,2026-06-08T04,30.3,72,1011,2.14,542,30.7\nS130,2026-06-08T05,31,67,1010,2.57,678,31\nS130,2026-06-08T06,31.7,56,1010,3.43,685,30.8\nS130,2026-06-08T07,30.2,68,1009,1.97,547,30.6\nS130,2026-06-08T08,30.2,67,1009,2.92,481,29.6\nS130,2026-06-08T09,29.9,67,1009,3.4,331,28\nS130,2026-06-12T00,24.4,97,1013,1.7,31,26.3\nS130,2026-06-12T01,25.2,95,1014,1.81,182,28.7\nS130,2026-06-12T02,24.9,96,1015,3.42,169,29.6\nS130,2026-06-12T03,25.2,94,1015,2.87,286,24\nS130,2026-06-12T04,26.4,90,1014,2.56,432,23.1\nS130,2026-06-12T05,27.7,80,1014,2.48,408,23.4\nS130,2026-06-12T06,25.8,91,1013,1.22,804,25.8\nS130,2026-06-12T07,26.7,85,1012,1.3,176,26.5\nS130,2026-06-12T08,27.9,72,1011,1.4,335,26.1\nS130,2026-06-12T09,27.8,72,1010,1.95,174,25.9\nS130,2026-06-16T00,25.2,95,1011,1.48,32,26.7\nS130,2026-06-16T01,26.3,91,1012,1.24,139,27.5\nS130,2026-06-16T02,28,81,1012,1.7,350,28.3\nS130,2026-06-16T03,29.4,73,1012,2.24,537,28.7\nS130,2026-06-16T04,30.1,71,1011,2.69,604,29.9\nS130,2026-06-16T05,30.8,66,1011,2.93,723,29.6\nS130,2026-06-16T06,31.2,61,1010,3.67,758,29.7\nS130,2026-06-16T07,30.7,63,1010,3.83,558,29.4\nS130,2026-06-16T08,29.7,69,1009,3.83,327,29\nS130,2026-06-16T09,29.7,68,1008,3.62,383,28.2\nS130,2026-06-20T00,25.1,95,1011,1.83,46,26.5\nS130,2026-06-20T01,26.2,91,1012,0.3,127,29.1\nS130,2026-06-20T02,27.6,85,1012,2.06,308,27.4\nS130,2026-06-20T03,26.5,89,1012,2.37,408,26.3\nS130,2026-06-20T04,27.6,83,1012,1.61,434,28.1\nS130,2026-06-20T05,28.5,76,1011,2.29,553,29.7\nS130,2026-06-20T06,29.6,70,1010,2.52,702,30.1\nS130,2026-06-20T07,29.7,72,1009,2.26,701,29.2\nS130,2026-06-20T08,29.6,73,1008,1.98,613,27.9\nS130,2026-06-20T09,29.4,71,1008,1.91,440,27.2\nS130,2026-06-24T00,24.8,99,1010,0.16,47,23.9\nS132,2026-04-01T00,25.2,95,1009,1.38,51,25.5\nS132,2026-04-01T01,27.7,84,1010,1.7,264,27.1\nS132,2026-04-01T02,29.6,71,1011,2.15,496,29.1\nS132,2026-04-01T03,31.2,64,1011,1.83,694,30.4\nS132,2026-04-01T04,32.5,59,1010,1.63,875,30.8\nS132,2026-04-01T05,33.3,56,1010,1.42,931,30.3\nS132,2026-04-01T06,33.4,53,1008,1.15,885,30.3\nS132,2026-04-01T07,33.7,52,1007,1.77,814,30.5\nS132,2026-04-01T08,32.1,55,1006,2.83,632,28.2\nS132,2026-04-01T09,28.7,73,1006,2.29,348,29\nS132,2026-04-05T00,25.8,92,1008,2.16,58,26\nS132,2026-04-05T01,27.9,83,1009,0.3,271,27.9\nS132,2026-04-05T02,29.5,73,1009,1.29,493,29.7\nS132,2026-04-05T03,30.6,66,1010,1.8,655,26.5\nS132,2026-04-05T04,31.2,67,1009,1.51,706,31.2\nS132,2026-04-05T05,31,67,1008,1.73,647,30.9\nS132,2026-04-05T06,33.4,56,1007,2.49,629,31.5\nS132,2026-04-05T07,31.1,66,1006,1.94,694,29.7\nS132,2026-04-05T08,31.5,63,1006,1.04,604,30.8\nS132,2026-04-05T09,29.7,70,1005,1.42,422,28.2\nS132,2026-04-09T00,24.3,99,1010,2.08,52,25.2\nS132,2026-04-09T01,25.7,95,1011,0.96,172,27.1\nS132,2026-04-09T02,28.4,80,1012,0.67,455,29.1\nS132,2026-04-09T03,29.5,75,1012,0.4,592,30\nS132,2026-04-09T04,30.6,71,1012,0.81,736,29.3\nS132,2026-04-09T05,31.7,66,1010,0.65,826,30.7\nS132,2026-04-09T06,31.7,66,1010,1.39,894,29.9\nS132,2026-04-09T07,31.3,69,1009,1.84,800,29.3\nS132,2026-04-09T08,28.8,81,1008,1.84,468,28.9\nS132,2026-04-09T09,28.8,79,1008,1.53,263,28.3\nS132,2026-04-13T00,26.3,96,1010,1.48,65,26.7\nS132,2026-04-13T01,28.8,85,1010,1.73,268,28.2\nS132,2026-04-13T02,30.5,74,1010,2.69,520,29.5\nS132,2026-04-13T03,31.6,68,1011,2.91,721,30.9\nS132,2026-04-13T04,30.9,68,1010,2.31,713,31\nS132,2026-04-13T05,32.2,65,1009,2.04,821,31\nS132,2026-04-13T06,31.9,61,1008,2.68,911,31.3\nS132,2026-04-13T07,32.2,62,1007,2.07,842,30.9\nS132,2026-04-13T08,31.4,63,1006,2.31,637,29.9\nS132,2026-04-13T09,29.8,71,1007,1.65,396,28.8\nS132,2026-04-17T00,26.3,87,1009,1.86,62,26.5\nS132,2026-04-17T01,28.3,80,1009,1.1,256,27.8\nS132,2026-04-17T02,30.5,69,1010,1.85,524,29.1\nS132,2026-04-17T03,31.4,65,1010,2.98,707,30.7\nS132,2026-04-17T04,31,68,1010,3.16,857,32\nS132,2026-04-17T05,32.1,64,1009,2.2,843,31.9\nS132,2026-04-17T06,29.5,75,1009,3.4,775,30\nS132,2026-04-17T07,30.8,66,1008,3.18,738,29.6\nS132,2026-04-17T08,30.1,66,1007,2.33,652,28.3\nS132,2026-04-17T09,30.5,66,1005,1.77,407,28.3\nS132,2026-04-21T00,24.2,95,1008,0.18,60,25.7\nS132,2026-04-21T01,25.7,90,1009,0.96,127,26.6\nS132,2026-04-21T02,26.7,86,1010,1.17,278,29.8\nS132,2026-04-21T03,28.5,77,1010,0.83,470,30.3\nS132,2026-04-21T04,30.1,72,1009,1.3,677,28\nS132,2026-04-21T05,30.8,69,1008,1.32,681,28.4\nS132,2026-04-21T06,25.4,93,1008,1.53,386,29.6\nS132,2026-04-21T07,25.6,95,1007,1.41,122,27.7\nS132,2026-04-21T08,26.5,91,1007,0.67,340,24\nS132,2026-04-21T09,26,91,1007,0.86,195,24.6\nS132,2026-04-25T00,25.9,95,1008,1.54,69,26.4\nS132,2026-04-25T01,28.6,83,1009,0.97,282,27.3\nS132,2026-04-25T02,30.4,73,1010,1.96,514,30.7\nS132,2026-04-25T03,31.6,68,1010,2.2,718,31\nS132,2026-04-25T04,32.1,67,1009,2.44,806,31.6\nS132,2026-04-25T05,29.7,75,1009,1.47,733,32.4\nS132,2026-04-25T06,32.6,66,1007,2.14,844,32.3\nS132,2026-04-25T07,33,63,1006,2.32,826,32.3\nS132,2026-04-25T08,30.4,73,1006,3.06,617,31.2\nS132,2026-04-25T09,30.9,70,1006,1.56,466,29\nS132,2026-04-29T00,26.4,94,1008,1.2,62,26.4\nS132,2026-04-29T01,28.7,84,1009,1.76,270,27.6\nS132,2026-04-29T02,28.5,81,1010,1.61,363,30\nS132,2026-04-29T03,30.4,75,1010,1.79,602,31.1\nS132,2026-04-29T04,31.6,70,1009,1.79,752,31.7\nS132,2026-04-29T05,32.5,64,1008,1.87,888,31.2\nS132,2026-04-29T06,33.1,57,1007,1.65,829,32.3\nS132,2026-04-29T07,32.9,57,1006,1.56,840,29.7\nS132,2026-04-29T08,31.3,62,1006,2.02,616,30.5\nS132,2026-04-29T09,30.6,66,1005,0.32,340,27.3\nS132,2026-05-03T00,25.8,95,1008,0.92,46,25.6\nS132,2026-05-03T01,28,87,1009,1.56,259,26.8\nS132,2026-05-03T02,29.4,80,1009,0.82,472,30.5\nS132,2026-05-03T03,30.6,75,1009,0.62,636,30.9\nS132,2026-05-03T04,31.3,73,1009,0.94,712,31.8\nS132,2026-05-03T05,31.9,69,1008,1.25,791,32.9\nS132,2026-05-03T06,31.7,68,1007,1.05,655,30.5\nS132,2026-05-03T07,27.6,84,1007,4.36,522,26.4\nS132,2026-05-03T08,25.7,92,1007,1.19,167,24.5\nS132,2026-05-03T09,25,95,1006,1.53,111,24.8\nS132,2026-05-07T00,25.3,94,1008,0.81,56,25.4\nS132,2026-05-07T01,27,92,1008,0.72,195,26.6\nS132,2026-05-07T02,28.8,83,1008,1.36,366,28.9\nS132,2026-05-07T03,29.5,80,1008,1.84,479,29.4\nS132,2026-05-07T04,30.4,75,1008,2.11,678,29.7\nS132,2026-05-07T05,30,74,1007,2.5,722,31.3\nS132,2026-05-07T06,29.7,78,1006,0.11,618,31.1\nS132,2026-05-07T07,29.4,76,1006,2.42,565,30.7\nS132,2026-05-07T08,28.2,81,1005,2.3,378,31.2\nS132,2026-05-07T09,28.7,79,1004,1.69,262,30.3\nS132,2026-05-11T00,25.8,96,1008,0.85,64,26\nS132,2026-05-11T01,28.7,83,1009,0.35,260,27.4\nS132,2026-05-11T02,30.1,74,1010,0.52,455,31.1\nS132,2026-05-11T03,31.1,69,1010,1.78,672,29.1\nS132,2026-05-11T04,31.5,70,1009,1.59,785,26.1\nS132,2026-05-11T05,31.9,68,1008,1.62,883,27.2\nS132,2026-05-11T06,30.6,69,1008,0.74,679,30\nS132,2026-05-11T07,30,72,1006,1.76,589,30.7\nS132,2026-05-11T08,30.1,71,1005,1.36,472,30.6\nS132,2026-05-11T09,30.4,71,1005,0.65,404,29\nS132,2026-05-15T00,24.3,99,1008,0.14,31,26\nS132,2026-05-15T01,24.6,97,1009,0.45,64,25.4\nS132,2026-05-15T02,25.1,98,1009,0.56,104,25.4\nS132,2026-05-15T03,24.9,97,1010,1.96,199,25.2\nS132,2026-05-15T04,24.9,96,1009,0.67,152,25.6\nS132,2026-05-15T05,24.7,97,1008,0.89,49,25.9\nS132,2026-05-15T06,26,95,1007,3.08,146,25.4\nS132,2026-05-15T07,26.4,88,1006,3.05,267,26.4\nS132,2026-05-15T08,27.9,77,1005,2.64,499,26.7\nS132,2026-05-15T09,28.2,75,1005,2.69,472,26.3\nS132,2026-05-19T00,25.4,97,1008,0.35,58,25.8\nS132,2026-05-19T01,28.3,85,1009,0.35,234,27.1\nS132,2026-05-19T02,29.8,79,1009,0.51,398,30.5\nS132,2026-05-19T03,30.3,77,1008,0.71,380,31.2\nS132,2026-05-19T04,30.9,73,1008,0.61,409,31.3\nS132,2026-05-19T05,31.5,69,1007,0.65,496,30.9\nS132,2026-05-19T06,29.9,80,1006,2.52,742,32.4\nS132,2026-05-19T07,28,90,1006,1.2,557,33\nS132,2026-05-19T08,28.1,87,1005,0.41,449,32.2\nS132,2026-05-19T09,29.2,83,1005,0.46,371,31.2\nS132,2026-05-23T00,26,97,1010,1.21,59,26.4\nS132,2026-05-23T01,28.9,86,1011,0.91,218,28.1\nS132,2026-05-23T02,30.6,74,1011,1.17,464,28.8\nS132,2026-05-23T03,31.5,68,1011,1.52,568,27.8\nS132,2026-05-23T04,32.4,65,1011,0.93,751,29.6\nS132,2026-05-23T05,32.5,63,1010,1.03,839,30.5\nS132,2026-05-23T06,29,80,1010,2.69,582,29.5\nS132,2026-05-23T07,28.7,81,1009,2.2,542,25.5\nS132,2026-05-23T08,30.3,72,1008,0.96,636,25.9\nS132,2026-05-23T09,30.2,69,1008,1.01,400,26.3\nS132,2026-05-27T00,26,91,1011,1.53,61,24.2\nS132,2026-05-27T01,28.1,82,1011,1.14,243,25\nS132,2026-05-27T02,30,72,1011,0.9,445,28.5\nS132,2026-05-27T03,31.6,64,1011,1.2,593,29.7\nS132,2026-05-27T04,32.6,59,1011,1.45,726,31.8\nS132,2026-05-27T05,32.6,55,1010,2.23,780,31.6\nS132,2026-05-27T06,32.9,54,1009,3.15,715,32.2\nS132,2026-05-27T07,32.8,55,1009,2.93,722,32.5\nS132,2026-05-27T08,32,59,1008,2.7,573,30.6\nS132,2026-05-27T09,31.2,61,1008,2.38,395,30.4\nS132,2026-05-31T00,27.5,90,1009,1.99,62,26.9\nS132,2026-05-31T01,28.7,83,1010,0.8,239,28.1\nS132,2026-05-31T02,27.7,85,1010,1.36,406,28.6\nS132,2026-05-31T03,30,73,1010,1.34,561,30.4\nS132,2026-05-31T04,31.6,67,1010,1.95,721,30.1\nS132,2026-05-31T05,32.2,66,1009,2.45,831,31\nS132,2026-05-31T06,31,69,1008,2.42,845,30.7\nS132,2026-05-31T07,28.6,81,1008,1.1,605,29.1\nS132,2026-05-31T08,30.1,73,1007,1.75,575,28.2\nS132,2026-05-31T09,30,72,1007,2.29,379,27.9\nS132,2026-06-04T00,28.6,84,1008,2.2,60,27.8\nS132,2026-06-04T01,29.5,77,1009,3.04,224,28.3\nS132,2026-06-04T02,29,80,1010,3.74,353,29.5\nS132,2026-06-04T03,30.8,70,1009,3.96,505,29.1\nS132,2026-06-04T04,32.1,65,1009,4.03,749,29.6\nS132,2026-06-04T05,32.6,64,1008,4.03,830,31.1\nS132,2026-06-04T06,33.1,59,1007,4.17,814,31.7\nS132,2026-06-04T07,33.1,57,1006,3.95,729,32.1\nS132,2026-06-04T08,32.8,58,1006,2.93,594,31.1\nS132,2026-06-04T09,31.8,61,1006,2.29,394,29.3\nS132,2026-06-08T00,26.8,93,1010,1.78,47,26.7\nS132,2026-06-08T01,28,86,1011,2.08,152,28.1\nS132,2026-06-08T02,29.1,80,1011,2.51,314,29.1\nS132,2026-06-08T03,28.2,84,1011,2.79,313,31.3\nS132,2026-06-08T04,29.2,80,1010,2.2,435,31.2\nS132,2026-06-08T05,30.1,75,1010,2.74,688,31\nS132,2026-06-08T06,30.8,64,1010,3.15,670,32.3\nS132,2026-06-08T07,30.1,68,1008,2.85,636,31.8\nS132,2026-06-08T08,28.2,81,1009,2.52,463,30.3\nS132,2026-06-08T09,28.7,80,1009,2.06,336,28.4\nS132,2026-06-12T00,23.9,99,1013,1.23,41,26\nS132,2026-06-12T01,25.2,96,1014,0.36,167,27.6\nS132,2026-06-12T02,24.9,96,1015,2.63,194,29.5\nS132,2026-06-12T03,25.3,95,1014,2.46,262,25.3\nS132,2026-06-12T04,26.6,89,1014,2.06,467,23.9\nS132,2026-06-12T05,28.5,77,1013,2.82,543,23.8\nS132,2026-06-12T06,25.9,93,1013,1.51,801,24.5\nS132,2026-06-12T07,26.5,89,1012,1.79,174,26.2\nS132,2026-06-12T08,27.7,74,1010,1.77,262,26.2\nS132,2026-06-12T09,27.6,75,1010,2.07,142,25.8\nS132,2026-06-16T00,24.5,96,1011,1.26,37,26.6\nS132,2026-06-16T01,25.7,96,1011,0.56,137,27.3\nS132,2026-06-16T02,27.5,89,1012,1.39,358,28.2\nS132,2026-06-16T03,29.6,75,1012,2.02,538,28.8\nS132,2026-06-16T04,30.7,67,1011,2.51,629,30.8\nS132,2026-06-16T05,31.1,65,1010,2.93,707,29.8\nS132,2026-06-16T06,31,61,1010,3.15,762,29.8\nS132,2026-06-16T07,30.9,62,1009,3.23,509,29.7\nS132,2026-06-16T08,29.8,68,1008,3.62,286,29.6\nS132,2026-06-16T09,29.7,69,1008,3.23,376,29.6\nS132,2026-06-20T00,24.5,99,1011,0.89,43,26.1\nS132,2026-06-20T01,25.7,96,1012,0.57,149,26.8\nS132,2026-06-20T02,26.9,85,1012,2.2,317,29.5\nS132,2026-06-20T03,26,91,1012,1.52,360,29.8\nS132,2026-06-20T04,27.3,84,1012,1.7,409,29.8\nS132,2026-06-20T05,28.6,79,1011,1.48,515,27.1\nS132,2026-06-20T06,30,69,1010,2.33,684,30.2\nS132,2026-06-20T07,30.2,69,1009,2.17,713,29.4\nS132,2026-06-20T08,30.1,70,1008,1.77,610,28.6\nS132,2026-06-20T09,29.8,72,1007,1.65,432,28.5\nS132,2026-06-24T00,24.6,98,1010,0.21,45,23.8\nS132,2026-06-24T01,25.2,98,1010,1.16,77,24.7\nS132,2026-06-24T02,26.6,91,1010,0.78,213,27.9\nS132,2026-06-24T03,28.9,79,1010,0.65,462,28.8\nS132,2026-06-24T04,30.2,72,1010,1.87,639,29.7\nS132,2026-06-24T05,27.4,84,1009,2.98,756,29\nS132,2026-06-24T06,29.5,78,1008,2.66,595,28.3\nS132,2026-06-24T07,26.5,89,1008,2.46,556,26.8\nS132,2026-06-24T08,27,89,1008,0.82,302,27\nS132,2026-06-24T09,27.3,88,1008,1.62,350,27.3\nS132,2026-06-28T00,25.7,96,1009,1.28,47,26.1\nS132,2026-06-28T01,28.4,85,1010,1.12,204,27.2\nS132,2026-06-28T02,30.2,71,1010,2.12,419,28.7\nS132,2026-06-28T03,31,68,1010,2.49,570,29.7\nS132,2026-06-28T04,31.4,67,1009,2.33,612,30.3\nS132,2026-06-28T05,31.7,65,1009,2.74,678,30.8\nS132,2026-06-28T06,31.3,65,1008,2.94,507,30.8\nS132,2026-06-28T07,31.9,61,1007,3.25,680,31.1\nS132,2026-06-28T08,31.5,61,1006,3.36,463,30.7\nS132,2026-06-28T09,30.7,65,1006,3.57,412,30.4\nS132,2026-07-02T00,24.1,100,1009,0.94,38,24.5\nS132,2026-07-02T01,25.1,97,1010,0.82,101,25.8\nS132,2026-07-02T02,26.9,89,1010,0.54,267,28.4\nS132,2026-07-02T03,28.4,79,1010,1.4,402,29.1\nS132,2026-07-02T04,29.3,76,1010,1.77,567,28.6\nS132,2026-07-02T05,30.1,73,1009,2.26,684,28.5\nS132,2026-07-02T06,28.9,77,1009,2.11,788,29.5\nS132,2026-07-02T07,29.3,73,1008,2.29,473,29.6\nS132,2026-07-02T08,29.4,70,1008,2.24,404,29.9\nS132,2026-07-02T09,29.3,69,1007,1.92,332,29.3\nS132,2026-07-06T00,24.6,99,1011,0.68,39,24.6\nS132,2026-07-06T01,26.7,91,1011,0.49,185,25.5\nS132,2026-07-06T02,28.2,82,1011,1.39,293,29.2\nS132,2026-07-06T03,29.5,73,1011,2.47,513,29.5\nS132,2026-07-06T04,30.9,67,1010,2.54,708,29.4\nS132,2026-07-06T05,31.4,64,1010,2.77,779,30.5\nS132,2026-07-06T06,30.3,70,1010,2.7,695,31.4\nS132,2026-07-06T07,30.6,70,1009,0.67,558,31.3\nS132,2026-07-06T08,30.6,67,1008,2.3,625,30.4\nS132,2026-07-06T09,27.8,85,1009,0.95,409,29.6\nS132,2026-07-10T00,26.2,91,1010,1.57,43,26.1\nS132,2026-07-10T01,26.7,84,1011,1.71,207,27.2\nS132,2026-07-10T02,28.3,81,1012,1.32,403,27.1\nS132,2026-07-10T03,30.5,68,1011,2.2,604,28.8\nS132,2026-07-10T04,31.1,65,1011,2.97,695,29.7\nS132,2026-07-10T05,31.3,64,1010,2.85,796,29.3\nS132,2026-07-10T06,31.7,62,1009,2.84,816,29.7\nS132,2026-07-10T07,31.6,61,1008,2.69,766,30.4\nS132,2026-07-10T08,31.4,61,1008,2.74,661,30.6\nS132,2026-07-10T09,30.9,62,1008,2.86,493,29.8\nS132,2026-07-14T00,26.9,86,1009,2.14,37,26.4\nS132,2026-07-14T01,28.3,78,1010,3.22,192,27.4\nS132,2026-07-14T02,29.5,71,1010,3.99,418,28.6\nS132,2026-07-14T03,30.4,67,1010,4.13,599,29.5\nS132,2026-07-14T04,30.9,65,1010,4.32,649,29.3\nS132,2026-07-14T05,31.4,63,1009,4.14,765,29.1\nS132,2026-07-14T06,32.2,57,1009,4.19,750,29.4\nS132,2026-07-14T07,31.8,58,1008,4.25,713,28.9\nS132,2026-07-14T08,31.1,59,1008,3.83,497,28.9\nS132,2026-07-14T09,30.7,61,1008,3.74,397,28.3\nS132,2026-07-18T00,25.9,95,1010,1.24,41,26.4\nS132,2026-07-18T01,27.9,88,1011,0.82,200,27.2\nS132,2026-07-18T02,29.6,75,1011,2.26,404,29.3\nS132,2026-07-18T03,30.4,70,1011,2.48,552,30.1\nS132,2026-07-18T04,31.1,65,1010,2.58,671,30.2\nS132,2026-07-18T05,31.6,62,1010,2.44,804,30.9\nS132,2026-07-18T06,31,61,1009,3.05,843,31\nS132,2026-07-18T07,31.3,64,1008,2.98,701,30.5\nS132,2026-07-18T08,31.2,61,1008,2.98,579,29.8\nS132,2026-07-18T09,29.4,74,1008,0.14,334,28.8\nS132,2026-07-22T00,26.8,85,1011,1.92,42,26.6\nS132,2026-07-22T01,28.5,78,1012,1.37,202,27.3\nS132,2026-07-22T02,29.9,69,1012,2.11,438,29.3\nS132,2026-07-22T03,27.8,81,1012,1,492,25.8\nS132,2026-07-22T04,28.4,81,1012,1.07,468,23.2\nS132,2026-07-22T05,29.6,76,1011,1.2,671,24.9\nS132,2026-07-22T06,27.2,84,1011,2.77,587,25\nS132,2026-07-22T07,26.9,82,1011,3.79,460,25.6\nS132,2026-07-22T08,27.5,79,1010,2.48,424,27.6\nS132,2026-07-22T09,28.1,75,1010,1.82,430,27.6\nS132,2026-07-26T00,24.4,99,1008,2.05,38,25.9\nS132,2026-07-26T01,24.9,96,1010,2.6,112,26.1\nS132,2026-07-26T02,25.6,94,1010,0.68,218,26.3\nS132,2026-07-26T03,26.8,91,1010,1.92,334,26.4\nS132,2026-07-26T04,28.3,78,1009,3.12,611,25.4\nS132,2026-07-26T05,27.5,84,1009,2.97,600,26.3\nS132,2026-07-26T06,29.1,71,1008,4.4,467,27.4\nS132,2026-07-26T07,27.4,79,1008,3.8,397,27.6\nS132,2026-07-26T08,29.1,71,1007,3.15,575,26.9\nS132,2026-07-26T09,28.4,74,1007,2.48,298,27.6\nS135,2026-04-25T00,25.9,95,1006,1.27,70,25.4\nS135,2026-04-25T01,28.6,83,1007,0.76,282,30.3\nS135,2026-04-25T02,30.6,71,1007,1.91,516,30.5\nS135,2026-04-25T03,31.5,68,1007,2.31,711,31.6\nS135,2026-04-25T04,31.5,67,1007,2.82,800,32\nS135,2026-04-25T05,30.6,70,1006,1.46,717,31.2\nS135,2026-04-25T06,32.8,63,1005,2.18,935,33\nS135,2026-04-25T07,32.5,63,1004,2.64,797,32.7\nS135,2026-04-25T08,30.7,70,1003,2.96,616,32\nS135,2026-04-25T09,30.5,67,1004,2.36,490,29.8\nS135,2026-04-29T00,26.2,96,1006,1.04,58,25.5\nS135,2026-04-29T01,28.1,80,1007,2.12,266,30.2\nS135,2026-04-29T02,28.6,80,1008,1.35,343,30.7\nS135,2026-04-29T03,30.6,74,1007,1.66,610,31.1\nS135,2026-04-29T04,31.7,68,1006,2.06,748,31.7\nS135,2026-04-29T05,32.4,63,1006,2.25,908,32.6\nS135,2026-04-29T06,32.8,57,1005,2.09,819,32.4\nS135,2026-04-29T07,32.7,55,1004,1.82,835,30.1\nS135,2026-04-29T08,31.5,58,1003,1.43,622,30\nS135,2026-04-29T09,31,62,1003,0.81,379,28.3\nS135,2026-05-03T00,25.5,96,1005,0.97,44,25\nS135,2026-05-03T01,27.8,86,1006,1.14,247,30.4\nS135,2026-05-03T02,29.6,78,1007,0.89,461,31.1\nS135,2026-05-03T03,30.9,73,1007,0.57,636,30.5\nS135,2026-05-03T04,31.8,68,1007,0.59,715,32.2\nS135,2026-05-03T05,32.4,65,1006,0.56,797,32.6\nS135,2026-05-03T06,31.9,63,1005,0.21,633,30\nS135,2026-05-03T07,26.8,85,1005,2.82,508,24.8\nS135,2026-05-03T08,26.4,89,1004,0.47,207,24.2\nS135,2026-05-03T09,26,92,1003,1.35,160,24.3\nS135,2026-05-07T00,25.1,99,1005,0.85,53,24.6\nS135,2026-05-07T01,26.9,94,1006,0.78,179,28.9\nS135,2026-05-07T02,28.5,85,1006,1.39,354,29.7\nS135,2026-05-07T03,29.3,79,1006,1.68,469,30\nS135,2026-05-07T04,30.5,73,1005,1.89,724,30.1\nS135,2026-05-07T05,29.8,71,1005,2.32,749,32.1\nS135,2026-05-07T06,29.7,78,1004,0.75,577,31.6\nS135,2026-05-07T07,28.9,78,1003,2.17,577,30.4\nS135,2026-05-07T08,28.4,80,1002,1.57,334,32.7\nS135,2026-05-07T09,28.8,78,1002,1.64,311,29.1\nS135,2026-05-11T00,25.3,99,1006,0.69,63,25.3\nS135,2026-05-11T01,28.5,83,1007,0.27,256,30.2\nS135,2026-05-11T02,30.1,72,1007,0.36,450,32\nS135,2026-05-11T03,31.4,64,1007,1.38,677,32.4\nS135,2026-05-11T04,32,64,1006,1.3,799,28.7\nS135,2026-05-11T05,32.2,64,1006,1.56,869,28.6\nS135,2026-05-11T06,30.3,70,1005,0.5,635,30.6\nS135,2026-05-11T07,30.8,67,1004,1.56,619,32.9\nS135,2026-05-11T08,30.5,68,1003,1.12,520,29.2\nS135,2026-05-11T09,30.3,70,1002,0.41,392,29.6\nS135,2026-05-15T00,24.1,100,1006,0.9,37,25.6\nS135,2026-05-15T01,24.3,100,1006,0.79,68,25.8\nS135,2026-05-15T02,24.8,98,1007,0.4,111,25.3\nS135,2026-05-15T03,24.8,99,1007,1.98,210,25.2\nS135,2026-05-15T04,24.8,99,1007,1.08,156,25.2\nS135,2026-05-15T05,24.4,99,1006,0.67,59,25.6\nS135,2026-05-15T06,25.7,96,1005,2.44,160,25.9\nS135,2026-05-15T07,26.6,87,1003,2.72,355,27.9\nS135,2026-05-15T08,28,77,1003,2.21,533,28.7\nS135,2026-05-15T09,28.3,74,1003,2.44,463,26.8\nS135,2026-05-19T00,25.1,97,1006,0.3,60,24.6\nS135,2026-05-19T01,28.3,85,1006,0.32,232,29.8\nS135,2026-05-19T02,29.9,77,1006,0.59,410,31.4\nS135,2026-05-19T03,30.3,75,1006,0.81,397,31.8\nS135,2026-05-19T04,30.7,73,1006,0.76,404,33.2\nS135,2026-05-19T05,31.3,70,1005,0.74,481,33.5\nS135,2026-05-19T06,28.9,86,1004,2.06,735,33\nS135,2026-05-19T07,28.1,91,1004,1.26,546,30.1\nS135,2026-05-19T08,28.6,85,1003,1.11,466,30.3\nS135,2026-05-19T09,29.2,81,1002,0.54,391,30.4\nS135,2026-05-23T00,25.9,97,1008,0.92,57,25.2\nS135,2026-05-23T01,28.8,87,1009,0.87,213,30.1\nS135,2026-05-23T02,30.5,72,1009,1.25,461,30.7\nS135,2026-05-23T03,31.3,68,1009,1.48,566,31.1\nS135,2026-05-23T04,32.2,63,1008,1.45,739,30.5\nS135,2026-05-23T05,31.7,66,1008,1.73,825,32\nS135,2026-05-23T06,28.9,82,1007,2.09,536,26.5\nS135,2026-05-23T07,28.8,82,1007,1.46,537,25.7\nS135,2026-05-23T08,30.4,70,1006,0.94,631,28.5\nS135,2026-05-23T09,29.7,73,1006,1.06,401,27.9\nS135,2026-05-27T00,25.5,92,1008,1.32,58,24.6\nS135,2026-05-27T01,27.9,82,1008,0.92,247,28.4\nS135,2026-05-27T02,30,71,1009,0.67,450,30.1\nS135,2026-05-27T03,31.5,63,1009,1.42,604,31.1\nS135,2026-05-27T04,32.6,57,1008,1.47,773,32.1\nS135,2026-05-27T05,33.2,54,1008,2.13,828,31.4\nS135,2026-05-27T06,32.4,52,1007,2.75,734,30.5\nS135,2026-05-27T07,32.6,52,1006,2.62,711,32.4\nS135,2026-05-27T08,31.9,57,1006,2.58,570,29.6\nS135,2026-05-27T09,30.9,63,1006,2.05,382,29.9\nS135,2026-05-31T00,27.4,88,1007,2.06,63,25\nS135,2026-05-31T01,29.2,77,1007,1.38,242,30.6\nS135,2026-05-31T02,27.3,87,1008,1.81,436,31.6\nS135,2026-05-31T03,29.6,76,1008,1.33,551,31.1\nS135,2026-05-31T04,31.4,66,1007,1.76,718,30.5\nS135,2026-05-31T05,32.3,62,1007,2.26,832,32.1\nS135,2026-05-31T06,31.8,67,1006,2.05,831,30.1\nS135,2026-05-31T07,28.3,84,1006,1.8,593,27.6\nS135,2026-05-31T08,29.8,75,1005,1.7,581,27\nS135,2026-05-31T09,30.1,71,1005,1.76,386,26.8\nS135,2026-06-04T00,28.3,87,1006,2.1,60,25.8\nS135,2026-06-04T01,29.3,79,1007,2.69,220,29.9\nS135,2026-06-04T02,28.2,85,1008,3.19,379,31.2\nS135,2026-06-04T03,30.1,74,1007,3.44,494,31.7\nS135,2026-06-04T04,31.9,65,1006,3.59,754,30.9\nS135,2026-06-04T05,32.5,63,1006,3.61,823,30.7\nS135,2026-06-04T06,32.9,58,1005,3.87,828,32.4\nS135,2026-06-04T07,33,56,1004,3.82,715,32.7\nS135,2026-06-04T08,31.4,60,1004,2.95,631,30.1\nS135,2026-06-04T09,32,62,1004,1.8,409,28.5\nS135,2026-06-08T00,26.5,96,1008,1.68,46,26.1\nS135,2026-06-08T01,27.7,90,1009,1.83,141,28.9\nS135,2026-06-08T02,28.4,83,1009,2.3,268,30\nS135,2026-06-08T03,27.6,90,1009,2.52,289,31.7\nS135,2026-06-08T04,28.7,87,1008,1.71,461,31.3\nS135,2026-06-08T05,29,85,1007,2.1,673,30.7\nS135,2026-06-08T06,30.8,62,1007,3.02,646,30.4\nS135,2026-06-08T07,28.9,77,1006,2.3,623,30.4\nS135,2026-06-08T08,28.3,83,1006,1.73,447,28.4\nS135,2026-06-08T09,28.3,84,1006,1.8,337,25.5\nS135,2026-06-12T00,23.7,100,1010,1.19,36,25\nS135,2026-06-12T01,24.8,98,1011,0.81,160,28\nS135,2026-06-12T02,24.6,97,1013,2.61,205,29\nS135,2026-06-12T03,24.8,96,1012,2.08,273,32.1\nS135,2026-06-12T04,26,93,1012,1.77,440,23.1\nS135,2026-06-12T05,28,80,1011,2.35,547,23.2\nS135,2026-06-12T06,26,93,1010,1.05,787,25.5\nS135,2026-06-12T07,26.4,89,1009,1.27,196,25.3\nS135,2026-06-12T08,27.5,76,1008,1.25,280,25.5\nS135,2026-06-12T09,27.6,74,1008,1.85,161,25.1\nS135,2026-06-16T00,24.6,98,1009,1.14,37,25.1\nS135,2026-06-16T01,25.6,99,1009,0.29,149,27.2\nS135,2026-06-16T02,27.3,90,1009,1.25,354,29.5\nS135,2026-06-16T03,29.4,74,1009,1.94,534,29.1\nS135,2026-06-16T04,30.5,67,1009,2.31,611,30.2\nS135,2026-06-16T05,31,64,1008,2.62,718,30.5\nS135,2026-06-16T06,31.2,59,1008,2.89,760,30.9\nS135,2026-06-16T07,30.9,61,1007,3,530,30.1\nS135,2026-06-16T08,29.8,67,1006,3.32,324,30.2\nS135,2026-06-16T09,29.8,67,1006,2.87,394,30.3\nS135,2026-06-20T00,24.8,96,1009,1.75,43,25.2\nS135,2026-06-20T01,25.9,91,1009,0.27,149,29.2\nS135,2026-06-20T02,27.5,84,1009,1.55,308,29.3\nS135,2026-06-20T03,25.8,90,1010,1.71,425,28.7\nS135,2026-06-20T04,27,87,1009,1.38,393,28.2\nS135,2026-06-20T05,28.6,79,1008,1.55,540,26.2\nS135,2026-06-20T06,30.4,65,1007,2.17,692,31.1\nS135,2026-06-20T07,30.5,65,1006,1.94,712,29.7\nS135,2026-06-20T08,30,69,1006,1.77,611,29.7\nS135,2026-06-20T09,29.9,69,1005,1.85,433,29.9\nS135,2026-06-24T00,24.1,100,1008,0.43,44,23.6\nS135,2026-06-24T01,24.6,100,1008,1.15,63,24.7\nS135,2026-06-24T02,26.1,94,1008,0.35,210,28.7\nS135,2026-06-24T03,28.7,79,1008,0.78,476,29\nS135,2026-06-24T04,30.2,70,1007,1.79,667,30.4\nS135,2026-06-24T05,26.8,88,1007,2.71,756,28.4\nS135,2026-06-24T06,29.8,76,1006,2.21,628,27\nS135,2026-06-24T07,25.9,91,1006,2.64,553,24.6\nS135,2026-06-24T08,26.8,93,1006,0.95,308,26.4\nS135,2026-06-24T09,27.2,88,1005,1.25,369,26.1\nS135,2026-06-28T00,25.5,96,1006,1.15,47,24.8\nS135,2026-06-28T01,28.3,84,1007,0.94,200,28.8\nS135,2026-06-28T02,30.2,69,1007,1.95,423,29.6\nS135,2026-06-28T03,30.9,66,1008,2.41,568,30.6\nS135,2026-06-28T04,31.3,64,1007,2.14,580,31\nS135,2026-06-28T05,31.7,63,1006,2.49,648,31.4\nS135,2026-06-28T06,31.3,64,1006,2.69,491,32.3\nS135,2026-06-28T07,31.9,60,1005,2.97,686,30.8\nS135,2026-06-28T08,31.3,61,1004,3.2,427,30.8\nS135,2026-06-28T09,30.7,63,1003,3.15,421,30.1\nS135,2026-07-02T00,23.7,100,1007,0.76,40,23.8\nS135,2026-07-02T01,24.8,98,1008,0.61,102,25.5\nS135,2026-07-02T02,26.8,90,1008,0.52,275,29.9\nS135,2026-07-02T03,28.3,80,1008,1.52,432,29.7\nS135,2026-07-02T04,29.3,75,1007,1.68,580,27.7\nS135,2026-07-02T05,29.9,72,1007,2.19,698,29.7\nS135,2026-07-02T06,28.6,78,1006,2.01,786,28.8\nS135,2026-07-02T07,29.3,72,1006,2.32,457,29.4\nS135,2026-07-02T08,29.3,68,1005,2.12,444,30.3\nS135,2026-07-02T09,29.2,69,1005,1.8,347,29.2\nS135,2026-07-06T00,24.3,99,1008,0.47,39,24.2\nS135,2026-07-06T01,26,97,1009,0.41,178,28.7\nS135,2026-07-06T02,27.4,86,1009,1.74,268,29.4\nS135,2026-07-06T03,28.9,78,1009,2.13,512,30.3\nS135,2026-07-06T05,31.3,64,1008,2.45,793,30.3\nS135,2026-07-06T06,30.2,71,1007,2.06,693,31.6\nS135,2026-07-06T07,31.5,65,1007,0.98,510,30.6\nS135,2026-07-06T08,29.4,77,1006,2.1,626,29.4\nS135,2026-07-06T09,28,88,1006,0.67,403,28.1\nS135,2026-07-10T00,26.3,90,1008,1.4,43,24\nS135,2026-07-10T01,27.4,84,1009,1.59,218,28.9\nS135,2026-07-10T02,27.7,85,1009,1.39,401,27.8\nS135,2026-07-10T03,30.4,67,1009,2.06,591,31.4\nS135,2026-07-10T04,31.1,61,1008,2.76,700,31\nS135,2026-07-10T05,31.4,61,1007,2.7,803,28.7\nS135,2026-07-10T06,31.7,60,1007,2.94,829,28\nS135,2026-07-10T07,31.5,60,1006,2.73,764,29.5\nS135,2026-07-10T08,31.3,60,1006,2.71,661,31.2\nS135,2026-07-10T09,30.8,61,1005,2.65,492,28.1\nS135,2026-07-14T00,26.6,88,1007,2.09,38,25\nS135,2026-07-14T01,27.9,82,1008,2.94,196,28.2\nS135,2026-07-14T02,29.1,73,1008,3.62,422,28.8\nS135,2026-07-14T03,30.3,67,1008,3.68,598,30\nS135,2026-07-14T04,30.8,64,1008,3.78,641,31.5\nS135,2026-07-14T05,31.3,62,1007,3.64,752,31.6\nS135,2026-07-14T06,32.1,56,1006,3.89,748,29.8\nS135,2026-07-14T07,31.8,56,1006,3.82,709,29.1\nS135,2026-07-14T08,31.2,57,1006,3.34,507,30.1\nS135,2026-07-14T09,30.7,59,1005,3.26,406,29\nS135,2026-07-18T00,26,95,1008,1.31,41,24.9\nS135,2026-07-18T01,28.4,83,1009,1.1,207,28.3\nS135,2026-07-18T02,29.6,73,1009,2.2,400,28.6\nS135,2026-07-18T03,30.3,67,1009,2.31,543,29.7\nS135,2026-07-18T04,31.2,62,1008,2.37,687,30.7\nS135,2026-07-18T05,31.4,62,1007,2.23,820,31.3\nS135,2026-07-18T06,32.4,56,1007,2.57,854,30.3\nS135,2026-07-18T07,32.2,57,1005,2.44,745,30.9\nS135,2026-07-18T08,31,60,1005,2.65,594,29.7\nS135,2026-07-18T09,29.8,72,1005,0.88,333,27.6\nS135,2026-07-22T00,26.4,89,1008,1.25,43,24.9\nS135,2026-07-22T01,28.2,81,1009,1.14,202,29.1\nS135,2026-07-22T02,27.9,82,1010,2.47,432,28.6\nS135,2026-07-22T03,28.9,78,1010,1.25,553,29\nS135,2026-07-22T04,29.6,74,1009,1.02,487,24.3\nS135,2026-07-22T05,28.7,81,1009,1.47,661,24.7\nS135,2026-07-22T06,26.8,88,1009,2.53,569,24.4\nS135,2026-07-22T07,26.3,85,1008,3.34,471,28.3\nS135,2026-07-22T08,27,83,1007,2.1,421,27.8\nS135,2026-07-22T09,27.8,74,1007,1.78,427,27.3\nS135,2026-07-26T00,24,99,1006,1.87,38,25\nS135,2026-07-26T01,24.9,97,1007,2.51,124,24.7\nS135,2026-07-26T02,25.5,94,1007,0.76,233,27.1\nS135,2026-07-26T03,26.6,92,1007,1.96,325,28.2\nS135,2026-07-26T04,27,86,1007,3.06,610,28.1\nS135,2026-07-26T05,27,89,1006,2.14,585,24.9\nS135,2026-07-26T06,27.2,85,1006,3.58,467,28.2\nS135,2026-07-26T07,26.9,81,1005,3.35,357,26.5\nS135,2026-07-26T08,28.5,72,1005,2.9,597,27.5\nS135,2026-07-26T09,28.1,75,1005,1.95,315,30\nS137,2026-04-01T00,25.8,94,1010,1.57,51,26.1\nS137,2026-04-01T01,27.8,83,1011,2.05,257,28.7\nS137,2026-04-01T02,29.4,72,1011,2.4,496,29.2\nS137,2026-04-01T03,30.7,65,1012,2.45,704,29.6\nS137,2026-04-01T04,31.6,62,1011,2.47,879,31.1\nS137,2026-04-01T05,32.4,59,1010,2.45,963,28.1\nS137,2026-04-01T06,32.5,56,1009,2.33,899,30.8\nS137,2026-04-01T07,32.6,55,1008,3.21,804,28.2\nS137,2026-04-01T08,31.5,58,1006,4.11,625,27.5\nS137,2026-04-01T09,29.5,66,1007,2.33,398,25.4\nS137,2026-04-05T00,26.8,86,1008,1.84,57,28.4\nS137,2026-04-05T01,28.6,76,1009,0.85,263,31.1\nS137,2026-04-05T02,30.5,65,1010,0.78,497,30.5\nS137,2026-04-05T03,31.2,61,1010,2.23,675,30.1\nS137,2026-04-05T04,31.5,63,1010,2.06,663,30\nS137,2026-04-05T05,32.2,60,1009,2.03,753,30.2\nS137,2026-04-05T06,32.9,54,1008,3.19,727,31.7\nS137,2026-04-05T07,32.1,56,1007,1.9,752,33.3\nS137,2026-04-05T08,31.4,57,1006,3.18,628,30.8\nS137,2026-04-05T09,29.9,70,1006,2.42,458,30.7\nS137,2026-04-09T00,25.1,96,1011,1.3,55,25.9\nS137,2026-04-09T01,26.3,91,1012,1.28,163,26\nS137,2026-04-09T02,27.8,86,1013,0.82,434,28.6\nS137,2026-04-09T03,28.5,83,1013,1.07,601,28\nS137,2026-04-09T04,29.5,80,1012,0.95,755,28.4\nS137,2026-04-09T05,30.4,76,1011,0.45,826,28.7\nS137,2026-04-09T06,30.1,74,1011,2.18,858,29.3\nS137,2026-04-09T07,28.9,79,1010,2.52,788,28.2\nS137,2026-04-09T08,28.6,84,1009,1.74,573,27.5\nS137,2026-04-09T09,28.4,83,1008,1.87,359,27.6\nS137,2026-04-13T00,27.2,93,1010,1.57,66,28.2\nS137,2026-04-13T01,28.9,84,1011,2.53,266,29.4\nS137,2026-04-13T02,29.9,77,1011,3.23,519,29.6\nS137,2026-04-13T03,30.7,71,1011,3.37,719,31\nS137,2026-04-13T04,30.9,71,1011,2.72,668,31.1\nS137,2026-04-13T05,31.4,68,1010,2.09,862,31.1\nS137,2026-04-13T06,31.4,64,1008,2.93,934,30.2\nS137,2026-04-13T07,31.9,62,1007,2.35,859,31.5\nS137,2026-04-13T08,31,67,1007,2.86,685,29.3\nS137,2026-04-13T09,30.1,71,1007,2.49,450,28.7\nS137,2026-04-17T00,26.8,87,1009,1.95,63,28.6\nS137,2026-04-17T01,28.4,79,1010,1.27,259,30\nS137,2026-04-17T02,30.2,69,1010,2.66,521,30.3\nS137,2026-04-17T03,30.7,68,1011,3.32,692,31\nS137,2026-04-17T04,30.7,68,1010,3.18,846,32.5\nS137,2026-04-17T05,31.7,63,1010,3,885,32\nS137,2026-04-17T06,29.2,71,1009,4.11,871,26.3\nS137,2026-04-17T07,30.5,63,1008,3.49,815,29.5\nS137,2026-04-17T08,30.4,66,1007,1.75,681,29.5\nS137,2026-04-17T09,30.5,64,1006,1.22,460,28.9\nS137,2026-04-21T00,24.5,96,1009,0.81,55,26.1\nS137,2026-04-21T01,25.6,88,1010,2.03,138,27.1\nS137,2026-04-21T02,26.3,85,1010,0.97,233,28.1\nS137,2026-04-21T03,28.4,78,1010,1.04,459,29\nS137,2026-04-21T04,29.8,73,1010,1.16,643,26.6\nS137,2026-04-21T05,30,71,1009,1.47,556,27.5\nS137,2026-04-21T06,25.8,91,1009,0.14,450,30.1\nS137,2026-04-21T07,26.7,88,1007,1.5,233,26.7\nS137,2026-04-21T08,27.6,82,1008,0.81,548,24.2\nS137,2026-04-21T09,26.7,86,1007,0.73,206,24.1\nS137,2026-04-25T00,26.8,92,1009,1.82,67,28.2\nS137,2026-04-25T01,28.8,84,1010,1.25,283,28.8\nS137,2026-04-25T02,30.4,73,1010,2.02,509,29.5\nS137,2026-04-25T03,31.2,71,1010,2.59,704,30.1\nS137,2026-04-25T04,31.2,71,1010,3.03,781,31.1\nS137,2026-04-25T05,30.3,72,1009,2.3,746,31.6\nS137,2026-04-25T06,32.7,65,1008,2.12,907,30.9\nS137,2026-04-25T07,32.3,65,1007,2.75,818,31.6\nS137,2026-04-25T08,31,69,1006,3.65,644,29.3\nS137,2026-04-25T09,30.1,70,1007,2.45,451,28.4\nS137,2026-04-29T00,27.1,92,1009,1.38,62,28.4\nS137,2026-04-29T01,28.6,83,1010,2.38,269,29.1\nS137,2026-04-29T02,28.5,80,1010,2.22,366,29.8\nS137,2026-04-29T03,30,77,1010,2.07,623,29.7\nS137,2026-04-29T04,31,73,1009,2.56,782,31.6\nS137,2026-04-29T05,31.6,68,1009,2.92,912,31.3\nS137,2026-04-29T06,32.1,62,1008,3.03,876,30.9\nS137,2026-04-29T07,32.1,60,1007,2.8,823,29.5\nS137,2026-04-29T08,31.5,63,1006,2.65,639,30.3\nS137,2026-04-29T09,30.6,68,1006,1.53,386,28.2\nS137,2026-05-03T00,26.7,88,1008,0.78,47,29.3\nS137,2026-05-03T01,28.4,82,1009,1.55,258,30.4\nS137,2026-05-03T02,29.5,78,1010,1.14,448,30.7\nS137,2026-05-03T03,30.4,75,1010,0.91,627,32.7\nS137,2026-05-03T04,31.2,72,1010,0.35,702,28.8\nS137,2026-05-03T05,31.1,72,1009,1.15,806,29.1\nS137,2026-05-03T06,30.2,75,1008,2.12,669,29.6\nS137,2026-05-03T07,26.4,92,1008,1.52,460,26\nS137,2026-05-03T08,26.8,87,1007,1.57,209,24.8\nS137,2026-05-03T09,26.3,90,1006,1.57,170,24.4\nS137,2026-05-07T00,26.1,96,1008,0.47,53,27.5\nS137,2026-05-07T01,27.4,92,1009,1.15,182,29.5\nS137,2026-05-07T02,28.5,84,1009,1.68,343,30.2\nS137,2026-05-07T03,29.2,80,1009,1.98,511,30.5\nS137,2026-05-07T04,29.6,77,1008,2.84,759,30.4\nS137,2026-05-07T05,28.7,81,1008,2.7,721,31.1\nS137,2026-05-07T06,30.5,75,1007,1.89,720,30.9\nS137,2026-05-07T07,28.1,84,1006,2.44,580,30\nS137,2026-05-07T08,28.1,84,1005,1.28,364,30.9\nS137,2026-05-07T09,28.7,80,1004,1.86,331,29.4\nS137,2026-05-11T00,26.3,94,1009,0.94,62,29.8\nS137,2026-05-11T01,28.6,85,1010,0.4,252,31.4\nS137,2026-05-11T02,29.9,76,1010,0.35,450,29.9\nS137,2026-05-11T03,30.6,71,1010,1.9,673,30.9\nS137,2026-05-11T04,31,71,1010,1.8,793,30\nS137,2026-05-11T05,31.1,71,1009,2.28,879,33.1\nS137,2026-05-11T06,30.5,70,1008,0.89,756,33.2\nS137,2026-05-11T07,30.8,68,1007,1.94,674,30\nS137,2026-05-11T08,30.1,71,1006,1.52,547,32.9\nS137,2026-05-11T09,30.1,73,1005,1.16,450,29\nS137,2026-05-15T00,24.4,98,1008,1.64,40,25.8\nS137,2026-05-15T01,24.6,98,1009,1.68,48,25.1\nS137,2026-05-15T02,25.4,95,1010,0.47,89,25.2\nS137,2026-05-15T03,25.1,96,1010,1.86,154,25\nS137,2026-05-15T04,25.2,95,1010,1.14,119,25.9\nS137,2026-05-15T05,25.2,96,1009,0.7,46,25.3\nS137,2026-05-15T06,26.1,94,1008,3.62,186,25.7\nS137,2026-05-15T07,27,82,1006,3.59,299,27.1\nS137,2026-05-15T08,28.3,75,1006,2.93,568,26.7\nS137,2026-05-15T09,28.3,73,1006,2.95,449,26.2\nS137,2026-05-19T00,26.7,95,1009,0.49,66,29.1\nS137,2026-05-19T01,29,85,1009,0.51,245,31.9\nS137,2026-05-19T02,29.9,79,1009,0.71,366,30.5\nS137,2026-05-19T03,30.2,77,1009,0.97,351,29.9\nS137,2026-05-19T04,30.4,77,1008,1.12,400,31.5\nS137,2026-05-19T05,30.8,74,1008,1.24,532,31.7\nS137,2026-05-19T06,29.8,80,1007,2.26,743,32.8\nS137,2026-05-19T07,29.6,83,1006,1.2,617,33.3\nS137,2026-05-19T08,29.1,84,1006,1.24,503,32.8\nS137,2026-05-19T09,29.6,82,1005,0.97,411,31.3\nS137,2026-05-23T00,27.4,90,1011,1.17,61,27.7\nS137,2026-05-23T01,29.5,81,1012,1.3,221,27.9\nS137,2026-05-23T02,30.8,71,1012,1.52,469,30.9\nS137,2026-05-23T03,31.1,67,1012,2.08,569,29.8\nS137,2026-05-23T04,31.5,67,1011,1.85,771,31\nS137,2026-05-23T05,31.4,67,1010,2.14,832,32.4\nS137,2026-05-23T06,31.1,62,1010,1.65,691,30.4\nS137,2026-05-23T07,29.6,74,1009,2.61,545,26.3\nS137,2026-05-23T08,30.6,69,1009,1.39,609,27.1\nS137,2026-05-23T09,30.5,68,1008,0.59,364,26.9\nS137,2026-05-27T00,26.5,84,1012,1.61,58,24.9\nS137,2026-05-27T01,28.5,76,1012,1.39,245,27.4\nS137,2026-05-27T02,30.4,66,1012,0.81,455,29.4\nS137,2026-05-27T03,31.6,61,1012,2,617,29.9\nS137,2026-05-27T04,32.3,59,1012,1.93,775,32.8\nS137,2026-05-27T05,32.9,56,1011,2.44,858,33.1\nS137,2026-05-27T06,33,53,1010,3.67,810,33.1\nS137,2026-05-27T07,33,55,1009,3.93,761,31.5\nS137,2026-05-27T08,32.4,56,1009,3.24,600,32.7\nS137,2026-05-27T09,31,63,1008,2.56,393,31.7\nS137,2026-05-31T00,28.2,82,1010,2.77,61,28.5\nS137,2026-05-31T01,29.4,75,1010,2.19,236,28.7\nS137,2026-05-31T02,28.3,78,1011,1.28,433,31.1\nS137,2026-05-31T03,30,71,1011,0.93,548,31.6\nS137,2026-05-31T04,31.3,67,1010,1.93,728,31.6\nS137,2026-05-31T05,32,64,1010,2.4,840,33\nS137,2026-05-31T06,31.3,65,1009,2.59,847,32\nS137,2026-05-31T07,30.2,71,1009,1.45,591,28.5\nS137,2026-05-31T08,30.2,71,1008,1.93,579,27.8\nS137,2026-05-31T09,30.5,67,1008,2.64,413,27.1\nS137,2026-06-04T00,29.6,75,1009,3.2,59,28.6\nS137,2026-06-04T01,30.1,72,1010,3.57,200,29.7\nS137,2026-06-04T02,30.4,69,1010,3.81,364,30.1\nS137,2026-06-04T03,31.4,65,1010,4.25,490,31.2\nS137,2026-06-04T04,32.5,62,1009,4.55,749,30.1\nS137,2026-06-04T05,33.1,58,1009,4.43,835,32.8\nS137,2026-06-04T06,33.9,53,1008,4.75,838,32.2\nS137,2026-06-04T07,33.7,53,1007,4.78,711,31.7\nS137,2026-06-04T08,33.5,54,1007,3.68,631,30.3\nS137,2026-06-04T09,32.7,56,1007,2.38,395,28.5\nS137,2026-06-08T00,28.1,80,1011,2.39,43,27.3\nS137,2026-06-08T01,29,77,1012,2.62,135,28.4\nS137,2026-06-08T02,29.6,74,1012,3.05,291,29.8\nS137,2026-06-08T03,28.9,78,1012,2.83,265,31.1\nS137,2026-06-08T04,30.3,72,1011,2.14,542,32.5\nS137,2026-06-08T05,31,67,1010,2.57,678,32.2\nS137,2026-06-08T06,31.8,56,1010,3.43,685,31.5\nS137,2026-06-08T07,30.2,68,1009,1.97,547,31.9\nS137,2026-06-08T08,30.3,67,1009,2.92,481,31.1\nS137,2026-06-08T09,29.9,67,1009,3.4,331,28.8\nS137,2026-06-12T00,24.4,97,1013,1.7,31,26.6\nS137,2026-06-12T01,25.3,95,1014,1.81,182,28.3\nS137,2026-06-12T02,25,96,1015,3.42,169,28.6\nS137,2026-06-12T03,25.2,94,1015,2.87,286,23.5\nS137,2026-06-12T04,26.4,90,1015,2.56,432,24.5\nS137,2026-06-12T05,27.7,80,1014,2.48,408,23.7\nS137,2026-06-12T06,25.9,91,1014,1.22,804,25.6\nS137,2026-06-12T07,26.7,85,1012,1.3,176,27\nS137,2026-06-12T08,28,72,1011,1.4,335,26.3\nS137,2026-06-12T09,27.9,72,1011,1.95,174,26.1\nS137,2026-06-16T00,25.3,95,1012,1.48,32,26.7\nS137,2026-06-16T01,26.4,91,1012,1.24,139,27.4\nS137,2026-06-16T02,28,81,1012,1.7,350,28\nS137,2026-06-16T03,29.5,73,1012,2.24,537,28.6\nS137,2026-06-16T04,30.1,71,1012,2.69,604,28.7\nS137,2026-06-16T05,30.8,66,1011,2.93,723,28.7\nS137,2026-06-16T06,31.2,61,1011,3.67,758,29.1\nS137,2026-06-16T07,30.8,63,1010,3.83,558,29\nS137,2026-06-16T08,29.8,69,1009,3.83,327,28.3\nS137,2026-06-16T09,29.8,68,1008,3.62,383,27.7\nS137,2026-06-20T00,25.1,95,1012,1.83,46,27.1\nS137,2026-06-20T01,26.3,91,1012,0.3,127,26.7\nS137,2026-06-20T02,27.6,85,1012,2.06,308,24.9\nS137,2026-06-20T03,26.5,89,1013,2.37,408,29.2\nS137,2026-06-20T04,27.7,83,1012,1.61,434,26.9\nS137,2026-06-20T05,28.6,76,1012,2.29,553,29.2\nS137,2026-06-20T06,29.6,70,1010,2.52,702,31.2\nS137,2026-06-20T07,29.8,72,1009,2.26,701,29.5\nS137,2026-06-20T08,29.7,73,1009,1.98,613,27.5\nS137,2026-06-20T09,29.4,71,1008,1.91,440,28.1\nS137,2026-06-24T00,24.8,99,1011,0.16,47,24.6\nS137,2026-06-24T01,25.4,98,1011,1.11,68,29.3\nS137,2026-06-24T02,26.9,89,1011,0.25,219,27.1\nS137,2026-06-24T03,28.9,78,1011,0.65,462,30.7\nS137,2026-06-24T04,29.6,74,1010,1.74,649,32.7\nS137,2026-06-24T05,27.6,85,1010,2.29,754,31.5\nS137,2026-06-24T06,30,69,1009,3.15,600,29.9\nS137,2026-06-24T07,26.6,88,1009,1.6,535,27.2\nS137,2026-06-24T08,27.3,85,1009,1.08,319,28.5\nS137,2026-06-24T09,28.4,79,1008,1.42,399,27.6\nS137,2026-06-28T00,27.3,87,1009,1.68,48,27.5\nS137,2026-06-28T01,29.4,74,1010,2.06,210,28.8\nS137,2026-06-28T02,30.4,68,1010,2.53,420,30\nS137,2026-06-28T03,31,66,1010,2.65,571,30.6\nS137,2026-06-28T04,31.8,62,1010,2.49,672,30.6\nS137,2026-06-28T05,32,60,1009,2.84,618,32\nS137,2026-06-28T06,31.9,59,1009,3.24,506,31.8\nS137,2026-06-28T07,32.4,57,1008,3.37,664,31.8\nS137,2026-06-28T08,31.8,58,1007,4.12,452,31.6\nS137,2026-06-28T09,30.9,62,1006,4.1,411,29.5\nS137,2026-07-02T00,24.7,99,1010,0.51,39,24.6\nS137,2026-07-02T01,26,95,1010,0.63,112,26.6\nS137,2026-07-02T02,27.4,87,1010,0.85,268,27.8\nS137,2026-07-02T03,28.2,79,1011,1.96,386,29\nS137,2026-07-02T04,28.6,78,1010,2.15,551,29.2\nS137,2026-07-02T05,29.1,76,1010,2.86,707,30.5\nS137,2026-07-02T06,28.8,76,1009,2.59,777,29.5\nS137,2026-07-02T07,29.1,73,1009,2.46,538,29.3\nS137,2026-07-02T08,29.1,72,1008,2.11,497,28.9\nS137,2026-07-02T09,28.9,73,1008,1.66,375,28.6\nS137,2026-07-06T00,25.4,93,1011,1.08,42,24.9\nS137,2026-07-06T01,27.2,87,1012,0.29,196,28.3\nS137,2026-07-06T02,28.6,77,1012,2.17,288,28.8\nS137,2026-07-06T03,30,69,1012,2.69,547,29.5\nS137,2026-07-06T04,31,63,1011,2.65,731,28.5\nS137,2026-07-06T05,31.7,60,1011,2.76,801,31\nS137,2026-07-06T06,32.2,58,1010,2.66,691,32.5\nS137,2026-07-06T07,31.7,59,1010,2.63,574,31\nS137,2026-07-06T08,31,62,1009,3.33,612,28.1\nS137,2026-07-06T09,30.1,68,1009,0.85,412,28.7\nS137,2026-07-10T00,27.4,84,1011,2.37,42,26.8\nS137,2026-07-10T01,28.3,77,1012,2.49,214,27.6\nS137,2026-07-10T02,29.5,70,1012,2.08,384,28\nS137,2026-07-10T03,31,61,1012,3.19,600,30.5\nS137,2026-07-10T04,31,61,1011,3.45,703,30.6\nS137,2026-07-10T05,31.4,61,1010,3.12,804,30.7\nS137,2026-07-10T06,31.7,59,1010,3.2,826,32.2\nS137,2026-07-10T07,31.6,59,1009,3.1,773,30.7\nS137,2026-07-10T08,31.6,58,1008,3.01,659,31.7\nS137,2026-07-10T09,31.2,59,1008,3.1,493,28.9\nS137,2026-07-14T00,27.7,81,1010,3.34,37,26.7\nS137,2026-07-14T01,28.8,72,1010,4.25,192,27.7\nS137,2026-07-14T02,29.8,68,1011,4.59,419,28.7\nS137,2026-07-14T03,30.8,62,1011,4.54,592,29\nS137,2026-07-14T04,31.2,60,1011,4.79,655,29.9\nS137,2026-07-14T05,31.7,58,1010,4.57,751,30.4\nS137,2026-07-14T06,32.9,52,1009,4.81,785,30.7\nS137,2026-07-14T07,32.3,53,1009,4.71,739,29.6\nS137,2026-07-14T08,31.8,54,1008,4.26,561,28.8\nS137,2026-07-14T09,31.3,56,1008,4.27,412,27.7\nS137,2026-07-18T00,27.4,84,1011,1.84,41,27.5\nS137,2026-07-18T01,28.9,76,1012,1.71,204,28.5\nS137,2026-07-18T02,30,69,1012,2.59,389,29\nS137,2026-07-18T03,30.7,64,1012,2.5,531,29.9\nS137,2026-07-18T04,31.7,58,1011,2.86,693,30.8\nS137,2026-07-18T05,32.1,56,1010,2.99,810,30.7\nS137,2026-07-18T06,33.4,51,1010,3.51,836,30.7\nS137,2026-07-18T07,32.7,52,1008,3.39,721,30.7\nS137,2026-07-18T08,31.8,55,1008,3.65,616,29.3\nS137,2026-07-18T09,31.4,58,1008,2.41,362,28.1\nS137,2026-07-22T00,27.9,77,1011,2.28,41,26.6\nS137,2026-07-22T01,29.4,69,1012,2.05,195,28.8\nS137,2026-07-22T02,30.3,63,1013,2.67,433,28.3\nS137,2026-07-22T03,30.3,64,1012,1.79,553,24.8\nS137,2026-07-22T04,30.3,65,1012,2.01,566,24.2\nS137,2026-07-22T05,30.6,64,1012,2.36,716,24.7\nS137,2026-07-22T06,27.9,75,1012,3.76,548,24.7\nS137,2026-07-22T07,27,81,1011,3.86,455,26.5\nS137,2026-07-22T08,27.6,76,1010,2.47,441,28.4\nS137,2026-07-22T09,28,75,1010,2.1,428,26.9\nS137,2026-07-26T00,24.7,97,1009,2.12,38,26.3\nS137,2026-07-26T01,25.3,95,1010,2.13,116,26.2\nS137,2026-07-26T02,26,93,1010,1.63,231,26.3\nS137,2026-07-26T03,27.6,82,1010,2.76,424,25.3\nS137,2026-07-26T04,27,85,1010,3.37,601,28.1\nS137,2026-07-26T05,28,81,1009,3.02,648,26.8\nS137,2026-07-26T06,27.8,77,1009,4.09,493,27.2\nS137,2026-07-26T07,27.5,77,1008,3.61,382,26.6\nS137,2026-07-26T08,28.5,74,1008,3.15,572,27.4\nS137,2026-07-26T09,28.6,72,1008,2.51,327,28.5\nS139,2026-04-01T00,26.3,92,1010,2.8,51,26.2\nS139,2026-04-01T01,27.1,86,1011,2.88,255,28.1\nS139,2026-04-01T02,28.2,78,1011,2.89,493,28.9\nS139,2026-04-01T03,29.2,72,1012,2.6,710,29.9\nS139,2026-04-01T04,29.7,69,1011,2.87,853,29.7\nS139,2026-04-01T05,29.7,69,1010,2.82,911,27.5\nS139,2026-04-01T06,30,67,1009,3.56,845,29.7\nS139,2026-04-01T07,29.6,69,1008,4.11,771,28.7\nS139,2026-04-01T08,29.7,69,1006,4.84,567,27\nS139,2026-04-01T09,27.1,80,1007,4.79,438,28.1\nS139,2026-04-05T00,27.1,90,1008,2.18,54,27.3\nS139,2026-04-05T01,27.5,83,1009,1.99,258,27.9\nS139,2026-04-05T02,27.9,81,1010,3.1,441,29\nS139,2026-04-05T03,28,80,1010,4.1,694,29.6\nS139,2026-04-05T04,28.2,80,1010,3.22,711,29.5\nS139,2026-04-05T05,28.7,76,1009,3,935,29.9\nS139,2026-04-05T06,29.8,72,1008,3.43,917,30.4\nS139,2026-04-05T07,29.5,74,1007,4.29,869,30.1\nS139,2026-04-05T08,29.1,76,1006,4.43,694,30.4\nS139,2026-04-05T09,29.1,76,1006,4.3,528,29.7\nS139,2026-04-09T00,25.9,87,1011,1.17,57,25.3\nS139,2026-04-09T01,26.3,87,1012,0.96,180,27.6\nS139,2026-04-09T02,27,84,1013,0.49,376,29.4\nS139,2026-04-09T03,27.4,83,1013,1.34,623,28.1\nS139,2026-04-09T04,27.9,81,1012,1.48,757,27.3\nS139,2026-04-09T05,28.5,78,1011,1.1,897,29.2\nS139,2026-04-09T06,28.3,82,1011,2.79,873,29.2\nS139,2026-04-09T07,28.2,81,1009,3.45,837,27.9\nS139,2026-04-09T08,28.7,79,1008,3.07,692,27.3\nS139,2026-04-09T09,28.4,81,1008,3.34,452,27.2\nS139,2026-04-13T00,27.6,93,1010,1.98,59,28.7\nS139,2026-04-13T01,28.5,86,1011,3.42,263,28.2\nS139,2026-04-13T02,29.1,80,1011,5.12,505,29.4\nS139,2026-04-13T03,29.1,75,1011,5.11,668,29.7\nS139,2026-04-13T04,29.3,76,1011,4.05,626,30.3\nS139,2026-04-13T05,29.2,76,1010,2.97,892,29.6\nS139,2026-04-13T06,30.5,69,1008,3.47,936,30.1\nS139,2026-04-13T07,30.6,67,1007,2.73,806,30\nS139,2026-04-13T08,30.6,65,1007,3.58,675,29.2\nS139,2026-04-13T09,30.1,66,1007,3.25,525,27.2\nS139,2026-04-17T00,27.2,83,1009,3.37,59,27.9\nS139,2026-04-17T01,27.9,80,1010,2.44,247,28.8\nS139,2026-04-17T02,28.6,77,1010,3.18,510,29.8\nS139,2026-04-17T03,28.6,79,1011,4.62,699,28.9\nS139,2026-04-17T04,28.9,77,1010,4.12,852,29.7\nS139,2026-04-17T05,29.2,75,1010,4.17,942,29.8\nS139,2026-04-17T06,28.1,81,1009,5.28,956,28.3\nS139,2026-04-17T07,28.8,76,1008,4.48,771,28.9\nS139,2026-04-17T08,29.5,71,1007,3.26,664,28.7\nS139,2026-04-17T09,29.5,68,1006,2.69,471,29.1\nS139,2026-04-21T00,26,89,1009,3.61,57,25.7\nS139,2026-04-21T01,26,86,1010,1.57,104,26.9\nS139,2026-04-21T02,26.5,83,1010,3.17,185,27.7\nS139,2026-04-21T03,27.4,76,1010,1.23,399,28\nS139,2026-04-21T04,27.9,74,1010,2.21,558,25.9\nS139,2026-04-21T05,28.1,75,1009,3.27,494,28.6\nS139,2026-04-21T06,27,78,1008,1.46,575,28.9\nS139,2026-04-21T07,27,79,1007,1.7,224,28.8\nS139,2026-04-21T08,27.4,77,1007,0.47,505,25.7\nS139,2026-04-21T09,27.3,78,1007,0.42,222,24.2\nS139,2026-04-25T00,27.5,89,1009,2.4,66,27.5\nS139,2026-04-25T01,28.3,83,1009,2.09,275,29.3\nS139,2026-04-25T02,29.3,77,1010,2.1,483,30\nS139,2026-04-25T03,30,72,1010,2.69,695,29.8\nS139,2026-04-25T04,30.2,71,1009,3.05,806,30.2\nS139,2026-04-25T05,28.1,81,1009,4.51,799,31.3\nS139,2026-04-25T06,30.7,70,1008,2.14,727,28.8\nS139,2026-04-25T07,31,66,1007,1.4,865,28.5\nS139,2026-04-25T08,30.7,67,1006,2.38,606,28.1\nS139,2026-04-25T09,29.1,73,1007,2.3,439,26.5\nS139,2026-04-29T00,27.7,92,1009,2.19,65,27.8\nS139,2026-04-29T01,28.6,85,1009,2.34,266,29.4\nS139,2026-04-29T02,28.5,80,1010,4.66,419,30.1\nS139,2026-04-29T03,29.2,77,1010,3.26,614,29.1\nS139,2026-04-29T04,29.8,75,1009,2.87,737,28.6\nS139,2026-04-29T05,30.3,72,1008,3.46,879,30.5\nS139,2026-04-29T06,31.2,63,1008,3.76,865,31.2\nS139,2026-04-29T07,31,62,1007,3.66,831,30.1\nS139,2026-04-29T08,31.3,60,1006,3.77,635,30.6\nS139,2026-04-29T09,30.8,62,1006,4.23,438,26\nS139,2026-05-03T00,27.8,84,1008,1.17,53,27.1\nS139,2026-05-03T01,28.6,79,1009,1.48,276,29.6\nS139,2026-05-03T02,28.7,78,1010,2.86,483,30.1\nS139,2026-05-03T03,29.2,76,1010,1.17,622,27.9\nS139,2026-05-03T04,29.4,74,1010,0.62,709,27.8\nS139,2026-05-03T05,29.1,77,1009,1.41,781,30.2\nS139,2026-05-03T06,29.6,71,1008,1.31,708,30.9\nS139,2026-05-03T07,28.3,78,1007,2.78,523,27.5\nS139,2026-05-03T08,27.2,84,1007,4.64,284,24.7\nS139,2026-05-03T09,26.6,89,1006,4.34,139,23.9\nS139,2026-05-07T00,27.6,86,1008,2.23,53,26.4\nS139,2026-05-07T01,28.2,81,1009,3.18,173,29.2\nS139,2026-05-07T02,28.2,81,1009,2.77,367,29.2\nS139,2026-05-07T03,28.4,80,1009,4.41,567,29.5\nS139,2026-05-07T04,28.1,82,1008,4.5,753,29.1\nS139,2026-05-07T05,28.4,80,1008,3.83,723,29.8\nS139,2026-05-07T06,29.4,75,1007,2.1,845,29.6\nS139,2026-05-07T07,28,81,1006,2.41,659,28.7\nS139,2026-05-07T08,28.4,79,1005,2.35,444,29.9\nS139,2026-05-07T09,28.5,80,1004,3.02,341,29\nS139,2026-05-11T00,27.7,87,1008,1.88,62,26.8\nS139,2026-05-11T01,28.4,83,1010,0.97,245,28.9\nS139,2026-05-11T02,28.6,81,1010,2.16,454,29.6\nS139,2026-05-11T03,28.4,81,1010,2.55,621,27.9\nS139,2026-05-11T04,28.7,78,1010,2.17,722,26.6\nS139,2026-05-11T05,28.8,79,1009,1.77,866,28.9\nS139,2026-05-11T06,28.9,80,1008,3.16,888,30\nS139,2026-05-11T07,29,77,1007,3.36,650,29.4\nS139,2026-05-11T08,29.1,74,1006,1.52,536,30\nS139,2026-05-11T09,29.4,72,1005,1.8,487,27.1\nS139,2026-05-15T00,26.3,85,1008,1.07,27,25.1\nS139,2026-05-15T01,26.3,87,1009,1.78,35,24.6\nS139,2026-05-15T02,26.3,87,1010,0.89,68,24.8\nS139,2026-05-15T03,25.5,92,1010,3.26,131,25.2\nS139,2026-05-15T04,26,86,1010,1.56,69,25.5\nS139,2026-05-15T05,26.5,86,1009,1.45,49,24.5\nS139,2026-05-15T06,27.3,81,1008,5.54,126,25\nS139,2026-05-15T07,27.2,82,1006,5.57,209,25.7\nS139,2026-05-15T08,27.4,80,1006,4.12,408,25.8\nS139,2026-05-15T09,27.5,79,1006,3.25,478,26.1\nS139,2026-05-19T00,28.6,86,1008,0.85,58,27.1\nS139,2026-05-19T01,29.3,79,1009,0.92,235,28.1\nS139,2026-05-19T02,29.5,78,1009,0.54,306,30.6\nS139,2026-05-19T03,29.7,77,1009,0.98,328,29.8\nS139,2026-05-19T04,29.8,77,1008,1.18,378,30.5\nS139,2026-05-19T05,29.9,77,1008,1.57,588,30.7\nS139,2026-05-19T06,29.3,80,1007,1.96,827,30.4\nS139,2026-05-19T07,29.3,80,1006,0.7,610,30.4\nS139,2026-05-19T08,28.9,84,1006,2.5,459,29.9\nS139,2026-05-19T09,28.8,85,1005,1.7,399,29.9\nS139,2026-05-23T00,28.2,94,1011,1.37,64,27.1\nS139,2026-05-23T01,29.3,81,1012,1.27,239,27.7\nS139,2026-05-23T02,30.6,61,1012,1.97,461,28.4\nS139,2026-05-23T03,30.3,67,1012,2.05,548,29.1\nS139,2026-05-23T04,30,70,1011,2.19,787,30.1\nS139,2026-05-23T05,30.5,70,1010,2.03,847,30.1\nS139,2026-05-23T06,30.8,63,1010,0.29,818,29.1\nS139,2026-05-23T07,30.2,65,1009,3.01,627,26.7\nS139,2026-05-23T08,29.3,75,1009,4.42,627,26.5\nS139,2026-05-23T09,29.7,73,1008,3.01,330,26.3\nS139,2026-05-27T00,28,84,1011,2.17,59,25\nS139,2026-05-27T01,28.6,75,1011,2.36,248,26.6\nS139,2026-05-27T02,29.5,70,1012,1.21,457,29.3\nS139,2026-05-27T03,29.9,70,1012,2.51,582,28.8\nS139,2026-05-27T04,30,72,1012,2.75,736,30.2\nS139,2026-05-27T05,30,73,1011,3.19,864,29.2\nS139,2026-05-27T06,30.4,75,1010,4.43,870,30.6\nS139,2026-05-27T07,30.7,68,1009,3.91,805,29.7\nS139,2026-05-27T08,30.7,67,1009,3.76,619,29\nS139,2026-05-27T09,29.9,74,1008,3.3,439,29.3\nS139,2026-05-31T00,28.7,82,1010,3.97,55,27.5\nS139,2026-05-31T01,27.8,83,1010,2.89,229,29.6\nS139,2026-05-31T02,28.6,76,1010,1.99,428,29.7\nS139,2026-05-31T03,29.4,71,1011,1.66,560,30.1\nS139,2026-05-31T04,29.6,71,1010,1.81,724,30.2\nS139,2026-05-31T05,29.5,73,1010,2.15,835,30.3\nS139,2026-05-31T06,29.4,75,1009,3.75,850,29.2\nS139,2026-05-31T07,29.6,73,1008,3.51,636,27.9\nS139,2026-05-31T08,29.5,74,1008,2.19,547,26.4\nS139,2026-05-31T09,29.3,75,1008,4.6,394,26.5\nS139,2026-06-04T00,29.5,77,1009,4.52,57,27.7\nS139,2026-06-04T01,29.5,78,1010,4.77,201,28.8\nS139,2026-06-04T02,29.8,75,1010,5.55,362,29.5\nS139,2026-06-04T03,30.3,73,1010,6.13,465,30.4\nS139,2026-06-04T04,30.6,73,1009,5.96,725,30.3\nS139,2026-06-04T05,31,70,1009,5.71,836,30.2\nS139,2026-06-04T06,31.7,65,1008,6.43,833,30.5\nS139,2026-06-04T07,31.9,62,1007,6.64,742,30.6\nS139,2026-06-04T08,31.5,65,1007,4.66,616,29.6\nS139,2026-06-04T09,31.6,64,1007,3.58,392,28\nS139,2026-06-08T00,27.8,85,1011,3.23,41,27.1\nS139,2026-06-08T01,28.3,83,1012,3.12,138,28.5\nS139,2026-06-08T02,28.6,81,1012,3.59,362,28.6\nS139,2026-06-08T03,28.8,78,1012,3.66,351,29.5\nS139,2026-06-08T04,28.9,79,1011,3.22,579,30.1\nS139,2026-06-08T05,29.1,76,1010,3.98,714,30.8\nS139,2026-06-08T06,30,71,1010,3.61,703,29.4\nS139,2026-06-08T07,29.9,70,1009,2.8,637,30.5\nS139,2026-06-08T08,29.4,72,1009,5.02,510,29.8\nS139,2026-06-08T09,28.6,80,1009,5.86,298,27.8\nS139,2026-06-12T00,26.3,90,1013,2.73,39,25.9\nS139,2026-06-12T01,26.1,89,1014,3.36,215,27.6\nS139,2026-06-12T02,26,91,1015,5.04,237,23.9\nS139,2026-06-12T03,26.3,90,1015,4.72,333,23.9\nS139,2026-06-12T04,26.9,85,1014,4.59,383,23.6\nS139,2026-06-12T05,27.5,83,1014,4.82,432,23.6\nS139,2026-06-12T06,27,83,1013,3.36,699,25.7\nS139,2026-06-12T07,27.5,79,1012,3.3,202,26.7\nS139,2026-06-12T08,28.2,71,1011,3.65,323,26.2\nS139,2026-06-12T09,28.3,70,1010,3.98,165,26.2\nS139,2026-06-16T00,26.7,84,1012,3.34,29,26.4\nS139,2026-06-16T01,27.3,81,1012,2.23,109,27.2\nS139,2026-06-16T02,27.8,79,1012,2.8,353,27.6\nS139,2026-06-16T03,28.3,78,1012,3.51,534,29.1\nS139,2026-06-16T04,28.6,79,1012,3.9,649,28.2\nS139,2026-06-16T05,28.8,80,1011,4.5,720,29\nS139,2026-06-16T06,29.5,72,1011,5.02,734,28.6\nS139,2026-06-16T07,29.3,74,1010,4.85,477,28.3\nS139,2026-06-16T08,29.4,72,1009,5.65,304,27.8\nS139,2026-06-16T09,29.3,74,1008,5.59,394,27.6\nS139,2026-06-20T00,26.6,85,1012,1.84,40,26\nS139,2026-06-20T01,26.9,83,1012,0.45,109,26.3\nS139,2026-06-20T02,26.8,86,1013,4.53,264,25.3\nS139,2026-06-20T03,26.7,83,1012,1.88,346,27.9\nS139,2026-06-20T04,27.3,81,1012,2.94,426,27.2\nS139,2026-06-20T05,27.5,81,1011,1.72,543,27.2\nS139,2026-06-20T06,28.1,79,1010,3.53,679,28.8\nS139,2026-06-20T07,28.5,76,1009,3.18,668,29.2\nS139,2026-06-20T08,28.8,72,1009,2.58,603,27.8\nS139,2026-06-20T09,29.1,69,1008,2.57,428,27.6\nS139,2026-06-24T00,26.7,88,1010,1.7,45,24.4\nS139,2026-06-24T01,26.9,88,1011,1.62,97,25.8\nS139,2026-06-24T02,27.4,86,1011,1.4,222,28\nS139,2026-06-24T03,28.2,80,1011,0.34,415,28.2\nS139,2026-06-24T04,28.4,75,1010,1.46,568,29.2\nS139,2026-06-24T05,28.3,78,1010,3.21,575,29.2\nS139,2026-06-24T06,28,78,1009,4.98,562,27.8\nS139,2026-06-24T07,27.7,79,1009,2.1,544,26.4\nS139,2026-06-24T08,28.1,78,1008,1.71,394,26.7\nS139,2026-06-24T09,28.1,76,1008,2.82,386,25.9\nS139,2026-06-28T00,28.3,85,1009,1.32,46,26.6\nS139,2026-06-28T01,29.4,73,1010,3.04,209,28.5\nS139,2026-06-28T02,29.7,70,1010,3.61,398,28.3\nS139,2026-06-28T03,29.8,70,1010,3.65,590,28.8\nS139,2026-06-28T04,30.2,66,1010,3.03,726,28.8\nS139,2026-06-28T05,30.1,68,1009,3.44,705,29.6\nS139,2026-06-28T06,30.3,68,1009,3.56,572,30.1\nS139,2026-06-28T07,30.7,64,1008,3.71,614,29.5\nS139,2026-06-28T08,30.2,69,1007,6.39,557,29.1\nS139,2026-06-28T09,30,71,1006,5.81,416,28.7\nS139,2026-07-02T00,26.6,87,1009,1.24,38,24.7\nS139,2026-07-02T01,27.2,84,1010,1.57,133,25.7\nS139,2026-07-02T02,27.5,82,1010,1.65,271,26.5\nS139,2026-07-02T03,27.9,77,1011,2.57,324,26.9\nS139,2026-07-02T04,27.8,81,1010,2.91,485,27\nS139,2026-07-02T05,28.1,80,1010,3.95,724,28.6\nS139,2026-07-02T06,27.9,78,1009,3.52,746,27.7\nS139,2026-07-02T07,28.1,74,1009,3.35,551,28.5\nS139,2026-07-02T08,28.4,72,1008,3.29,483,27.9\nS139,2026-07-02T09,28.5,72,1008,2.83,357,27.7\nS139,2026-07-06T00,26.7,96,1011,1.66,42,24.6\nS139,2026-07-06T01,27.3,89,1012,0.96,191,27.2\nS139,2026-07-06T02,28.3,79,1012,1.76,342,28.7\nS139,2026-07-06T03,29,74,1012,3.84,567,28.2\nS139,2026-07-06T04,29,76,1011,4.04,689,28.5\nS139,2026-07-06T05,29,76,1011,3.58,826,29.7\nS139,2026-07-06T06,30.6,63,1010,4,745,29.1\nS139,2026-07-06T07,30.6,63,1009,3.23,656,29.5\nS139,2026-07-06T08,30.2,65,1009,4.58,602,28.9\nS139,2026-07-06T09,29.6,68,1009,2.19,439,28.5\nS139,2026-07-10T00,29.1,70,1011,4.25,41,26.4\nS139,2026-07-10T01,27.6,77,1012,3.05,161,27.2\nS139,2026-07-10T02,28.8,74,1012,2.03,356,27.4\nS139,2026-07-10T03,29.5,70,1012,3.58,602,28.9\nS139,2026-07-10T04,29.5,70,1011,3.97,696,28.1\nS139,2026-07-10T05,29.7,69,1010,3.51,804,28.6\nS139,2026-07-10T06,30,67,1010,4.17,814,29.5\nS139,2026-07-10T07,29.9,68,1009,4.85,782,29.5\nS139,2026-07-10T08,29.7,70,1008,5.41,653,29.4\nS139,2026-07-10T09,29.7,72,1008,5.37,494,27.9\nS139,2026-07-14T00,28.6,76,1010,5.26,34,26.2\nS139,2026-07-14T01,28.7,76,1010,5.81,175,27.6\nS139,2026-07-14T02,29.2,73,1011,6.13,396,28.9\nS139,2026-07-14T03,29.5,71,1011,6.27,557,29.2\nS139,2026-07-14T04,29.8,70,1010,6.49,664,28.9\nS139,2026-07-14T05,30,69,1010,6.31,769,28.8\nS139,2026-07-14T06,30.4,65,1009,6.34,810,29\nS139,2026-07-14T07,30.4,65,1009,6.63,729,28.5\nS139,2026-07-14T08,30.3,65,1008,6.22,557,28.2\nS139,2026-07-14T09,30.2,66,1008,6.11,383,27.4\nS139,2026-07-18T00,28.5,76,1010,3.15,39,26.4\nS139,2026-07-18T01,28.8,75,1011,3.24,194,27.9\nS139,2026-07-18T02,29.2,73,1011,4,400,28.6\nS139,2026-07-18T03,29.3,73,1012,4.29,545,29\nS139,2026-07-18T04,29.6,71,1011,4.56,659,29.8\nS139,2026-07-18T05,30,69,1010,4.13,800,29.4\nS139,2026-07-18T06,30.7,63,1010,4.95,827,29\nS139,2026-07-18T07,30.6,64,1008,4.81,723,29.4\nS139,2026-07-18T08,30.7,62,1008,4.48,617,28.8\nS139,2026-07-18T09,30.3,63,1008,3.05,415,27.7\nS139,2026-07-22T00,28.2,74,1011,4.58,39,26.2\nS139,2026-07-22T01,28.7,74,1012,2.85,197,27.5\nS139,2026-07-22T02,28.6,71,1013,2.61,426,27.6\nS139,2026-07-22T03,27.2,78,1012,1.5,439,27.6\nS139,2026-07-22T04,27.6,80,1012,2.71,638,24.2\nS139,2026-07-22T05,27.4,78,1012,2.69,746,24.5\nS139,2026-07-22T06,26.7,83,1012,5.35,562,25.2\nS139,2026-07-22T07,26.9,81,1011,5.03,423,26\nS139,2026-07-22T08,27.3,78,1010,3.75,493,26.6\nS139,2026-07-22T09,27.4,78,1010,2.7,399,26.7\nS139,2026-07-26T00,26.5,86,1009,3.63,36,25.8\nS139,2026-07-26T01,25.6,89,1010,2.77,66,26.1\nS139,2026-07-26T02,26.4,87,1010,1.93,193,26.1\nS139,2026-07-26T03,27.3,79,1010,3.46,442,25.1\nS139,2026-07-26T04,27.4,79,1010,3.83,639,27\nS139,2026-07-26T05,27.5,78,1009,4.72,649,26.4\nS139,2026-07-26T06,28.4,72,1009,6.96,525,26.7\nS139,2026-07-26T07,28.3,75,1008,6.04,405,26.2\nS139,2026-07-26T08,28.9,69,1008,5.33,521,27\nS139,2026-07-26T09,29.2,68,1007,5.18,347,26.8\nS140,2026-04-01T00,25.2,95,1008,1.38,51,26.4\nS140,2026-04-01T01,27.7,83,1009,1.7,264,28.7\nS140,2026-04-01T02,29.5,71,1009,2.15,496,29\nS140,2026-04-01T03,31.1,64,1010,1.83,694,30.2\nS140,2026-04-01T04,32.5,59,1009,1.63,875,29.5\nS140,2026-04-01T05,33.2,56,1008,1.42,931,30.4\nS140,2026-04-01T06,33.3,53,1007,1.15,885,30.6\nS140,2026-04-01T07,33.7,52,1006,1.77,814,30.2\nS140,2026-04-01T09,28.6,73,1005,2.29,348,27.6\nS140,2026-04-05T00,25.7,92,1007,2.16,58,27\nS140,2026-04-05T01,27.9,83,1007,0.3,271,29\nS140,2026-04-05T02,29.5,73,1008,1.29,493,28.9\nS140,2026-04-05T03,30.5,66,1008,1.8,655,29.4\nS140,2026-04-05T04,31.1,67,1008,1.51,706,27.8\nS140,2026-04-05T05,31,67,1007,1.73,647,31.4\nS140,2026-04-05T06,33.3,56,1006,2.49,629,31.3\nS140,2026-04-05T07,31.1,66,1005,1.94,694,31\nS140,2026-04-05T08,31.5,63,1004,1.04,604,29\nS140,2026-04-05T09,29.6,70,1004,1.42,422,25.2\nS140,2026-04-09T00,24.2,99,1009,2.08,52,24.4\nS140,2026-04-09T01,25.6,95,1010,0.96,172,27.6\nS140,2026-04-09T02,28.4,80,1011,0.67,455,28.3\nS140,2026-04-09T03,29.5,75,1011,0.4,592,28.8\nS140,2026-04-09T04,30.5,71,1010,0.81,736,28.6\nS140,2026-04-09T05,31.6,66,1009,0.65,826,30.2\nS140,2026-04-09T06,31.6,66,1009,1.39,894,28.7\nS140,2026-04-09T07,31.2,69,1008,1.84,800,28.1\nS140,2026-04-09T08,28.8,81,1007,1.84,468,28.7\nS140,2026-04-09T09,28.8,79,1007,1.53,263,28.5\nS140,2026-04-13T00,26.3,96,1008,1.48,65,27.3\nS140,2026-04-13T01,28.8,85,1009,1.73,268,29.2\nS140,2026-04-13T02,30.5,74,1009,2.69,520,29.4\nS140,2026-04-13T03,31.5,68,1009,2.91,721,29.8\nS140,2026-04-13T04,30.9,68,1009,2.31,713,31.2\nS140,2026-04-13T05,32.2,65,1008,2.04,821,31.8\nS140,2026-04-13T06,31.9,61,1007,2.68,911,31.2\nS140,2026-04-13T07,32.2,62,1006,2.07,842,31.3\nS140,2026-04-13T08,31.4,63,1005,2.31,637,27.9\nS140,2026-04-13T09,29.8,71,1006,1.65,396,27.9\nS140,2026-04-17T00,26.2,87,1008,1.86,62,28.4\nS140,2026-04-17T01,28.2,80,1008,1.1,256,29.7\nS140,2026-04-17T02,30.4,69,1009,1.85,524,29.7\nS140,2026-04-17T03,31.4,65,1009,2.98,707,31.4\nS140,2026-04-17T04,31,68,1009,3.16,857,31\nS140,2026-04-17T05,32,64,1008,2.2,843,30.7\nS140,2026-04-17T06,29.4,75,1008,3.4,775,28.1\nS140,2026-04-17T07,30.7,66,1006,3.18,738,28.3\nS140,2026-04-17T08,30.1,66,1006,2.33,652,28.1\nS140,2026-04-17T09,30.4,66,1004,1.77,407,26.6\nS140,2026-04-21T00,24.2,95,1007,0.18,60,25.3\nS140,2026-04-21T01,25.6,90,1008,0.96,127,26.4\nS140,2026-04-21T02,26.7,86,1008,1.17,278,28.5\nS140,2026-04-21T03,28.5,77,1008,0.83,470,30.9\nS140,2026-04-21T04,30,72,1008,1.3,677,26.6\nS140,2026-04-21T05,30.8,69,1007,1.32,681,26.8\nS140,2026-04-21T06,25.4,93,1007,1.53,386,27.7\nS140,2026-04-21T07,25.6,95,1006,1.41,122,25.3\nS140,2026-04-21T08,26.4,91,1006,0.67,340,24.1\nS140,2026-04-21T09,26,91,1006,0.86,195,23.7\nS140,2026-04-25T00,25.8,95,1007,1.54,69,27.3\nS140,2026-04-25T01,28.5,83,1008,0.97,282,29.8\nS140,2026-04-25T02,30.4,73,1008,1.96,514,29.9\nS140,2026-04-25T03,31.6,68,1008,2.2,718,30.8\nS140,2026-04-25T04,32.1,67,1008,2.44,806,31.6\nS140,2026-04-25T05,29.7,75,1008,1.47,733,32.3\nS140,2026-04-25T06,32.6,66,1006,2.14,844,30.6\nS140,2026-04-25T07,33,63,1005,2.32,826,31.8\nS140,2026-04-25T08,30.4,73,1004,3.06,617,31.5\nS140,2026-04-25T09,30.9,70,1005,1.56,466,27.7\nS140,2026-04-29T00,26.4,94,1007,1.2,62,27.6\nS140,2026-04-29T01,28.7,84,1008,1.76,270,29.1\nS140,2026-04-29T02,28.5,81,1009,1.61,363,30.6\nS140,2026-04-29T03,30.4,75,1009,1.79,602,31.1\nS140,2026-04-29T04,31.6,70,1008,1.79,752,31.4\nS140,2026-04-29T05,32.5,64,1007,1.87,888,31.3\nS140,2026-04-29T06,33,57,1006,1.65,829,31.1\nS140,2026-04-29T07,32.9,57,1005,1.56,840,29.5\nS140,2026-04-29T08,31.2,62,1004,2.02,616,30.1\nS140,2026-04-29T09,30.5,65,1004,0.32,340,27\nS140,2026-05-03T00,25.8,95,1006,0.92,46,27.4\nS140,2026-05-03T01,27.9,87,1008,1.56,259,29.5\nS140,2026-05-03T02,29.4,80,1008,0.82,472,30.7\nS140,2026-05-03T03,30.6,75,1008,0.62,636,30.2\nS140,2026-05-03T04,31.3,73,1008,0.94,712,30.9\nS140,2026-05-03T05,31.9,69,1007,1.25,791,31.3\nS140,2026-05-03T06,31.7,68,1006,1.05,655,29.2\nS140,2026-05-03T07,27.6,84,1006,4.36,522,24.2\nS140,2026-05-03T08,25.7,92,1006,1.19,167,23.8\nS140,2026-05-03T09,25,95,1005,1.53,111,23.9\nS140,2026-05-07T00,25.3,94,1006,0.81,56,25.4\nS140,2026-05-07T01,26.9,92,1007,0.72,195,28.5\nS140,2026-05-07T02,28.8,83,1007,1.36,366,28.7\nS140,2026-05-07T03,29.5,80,1007,1.84,479,30.9\nS140,2026-05-07T04,30.3,75,1007,2.11,678,30.3\nS140,2026-05-07T05,29.9,74,1006,2.5,722,28.7\nS140,2026-05-07T06,29.7,78,1005,0.11,618,30.3\nS140,2026-05-07T07,29.4,76,1004,2.42,565,28.4\nS140,2026-05-07T08,28.2,81,1004,2.3,378,28.9\nS140,2026-05-07T09,28.7,79,1003,1.69,262,27.8\nS140,2026-05-11T00,25.8,96,1007,0.85,64,27.4\nS140,2026-05-11T01,28.6,83,1008,0.35,260,29.4\nS140,2026-05-11T02,30.1,74,1008,0.52,455,31\nS140,2026-05-11T03,31.1,69,1008,1.78,672,28.6\nS140,2026-05-11T04,31.4,70,1008,1.59,785,28.3\nS140,2026-05-11T05,31.9,68,1007,1.62,883,27.4\nS140,2026-05-11T06,30.6,69,1006,0.74,679,29.6\nS140,2026-05-11T07,29.9,72,1005,1.76,589,29.1\nS140,2026-05-11T08,30,71,1004,1.36,472,28\nS140,2026-05-11T09,30.3,71,1004,0.65,404,28.8\nS140,2026-05-15T00,24.2,99,1007,0.14,31,25.7\nS140,2026-05-15T01,24.5,97,1008,0.45,64,25.3\nS140,2026-05-15T02,25.1,98,1008,0.56,104,24.9\nS140,2026-05-15T03,24.8,97,1009,1.96,199,24.7\nS140,2026-05-15T04,24.9,96,1008,0.67,152,24.8\nS140,2026-05-15T05,24.7,97,1007,0.89,49,25.3\nS140,2026-05-15T06,25.9,95,1006,3.08,146,25\nS140,2026-05-15T07,26.4,88,1005,3.05,267,26.9\nS140,2026-05-15T08,27.9,77,1004,2.64,499,27.2\nS140,2026-05-15T09,28.2,75,1004,2.69,472,26.2\nS140,2026-05-19T00,25.4,97,1007,0.35,58,26.8\nS140,2026-05-19T01,28.3,85,1008,0.35,234,29.3\nS140,2026-05-19T02,29.8,79,1007,0.51,398,29.5\nS140,2026-05-19T03,30.3,77,1007,0.71,380,31.1\nS140,2026-05-19T04,30.9,73,1007,0.61,409,31.2\nS140,2026-05-19T05,31.5,69,1006,0.65,496,31.6\nS140,2026-05-19T06,29.8,80,1005,2.52,742,31.7\nS140,2026-05-19T07,28,90,1005,1.2,557,31.3\nS140,2026-05-19T08,28,87,1004,0.41,449,29.6\nS140,2026-05-19T09,29.1,83,1003,0.46,371,29\nS140,2026-05-23T00,26,97,1009,1.21,59,27.3\nS140,2026-05-23T01,28.9,86,1010,0.91,218,29.7\nS140,2026-05-23T02,30.6,74,1010,1.17,464,29.8\nS140,2026-05-23T03,31.4,68,1010,1.52,568,28.7\nS140,2026-05-23T04,32.3,65,1009,0.93,751,31.2\nS140,2026-05-23T05,32.4,63,1009,1.03,839,31.4\nS140,2026-05-23T06,28.9,80,1008,2.69,582,27.4\nS140,2026-05-23T07,28.7,81,1008,2.2,542,23.8\nS140,2026-05-23T08,30.2,72,1007,0.96,636,27\nS140,2026-05-23T09,30.1,69,1007,1.01,400,26.6\nS140,2026-05-27T00,25.9,91,1010,1.53,61,24.7\nS140,2026-05-27T01,28.1,82,1010,1.14,243,28.1\nS140,2026-05-27T02,30,72,1010,0.9,445,30\nS140,2026-05-27T03,31.5,64,1010,1.2,593,30.3\nS140,2026-05-27T04,32.5,59,1010,1.45,726,30.5\nS140,2026-05-27T05,32.6,55,1009,2.23,780,30.7\nS140,2026-05-27T06,32.9,54,1008,3.15,715,29.7\nS140,2026-05-27T07,32.7,55,1008,2.93,722,30.2\nS140,2026-05-27T08,31.9,58,1007,2.7,573,28.3\nS140,2026-05-27T09,31.2,61,1007,2.38,395,28.6\nS140,2026-05-31T00,27.4,90,1008,1.99,62,28.2\nS140,2026-05-31T01,28.6,83,1008,0.8,239,29.9\nS140,2026-05-31T02,27.7,85,1009,1.36,406,30.1\nS140,2026-05-31T03,29.9,73,1009,1.34,561,31.1\nS140,2026-05-31T04,31.5,67,1008,1.95,721,30.3\nS140,2026-05-31T05,32.1,66,1008,2.45,831,30.9\nS140,2026-05-31T06,30.9,69,1007,2.42,845,29.9\nS140,2026-05-31T07,28.6,81,1007,1.1,605,27.4\nS140,2026-05-31T08,30.1,73,1006,1.75,575,27.2\nS140,2026-05-31T09,29.9,72,1006,2.29,379,26.8\nS140,2026-06-04T00,28.6,84,1007,2.2,60,28.6\nS140,2026-06-04T01,29.4,77,1008,3.04,224,29.9\nS140,2026-06-04T02,29,80,1009,3.74,353,30.5\nS140,2026-06-04T03,30.7,70,1008,3.96,505,30.8\nS140,2026-06-04T04,32,65,1008,4.03,749,30.5\nS140,2026-06-04T05,32.6,64,1007,4.03,830,31.1\nS140,2026-06-04T06,33,59,1006,4.17,814,31.6\nS140,2026-06-04T07,33.1,57,1005,3.95,729,31\nS140,2026-06-04T08,32.8,58,1005,2.93,594,28.6\nS140,2026-06-04T09,31.8,61,1005,2.29,394,28.1\nS140,2026-06-08T00,26.8,93,1009,1.78,47,26.3\nS140,2026-06-08T01,27.9,86,1010,2.08,152,27.9\nS140,2026-06-08T02,29,80,1010,2.51,314,30.3\nS140,2026-06-08T03,28.2,84,1010,2.79,313,28.8\nS140,2026-06-08T04,29.1,80,1009,2.2,435,30.7\nS140,2026-06-08T05,30,75,1008,2.74,688,30.9\nS140,2026-06-08T06,30.7,64,1008,3.15,670,30.8\nS140,2026-06-08T07,30,68,1007,2.85,636,29.7\nS140,2026-06-08T08,28.1,81,1008,2.52,463,28.2\nS140,2026-06-08T09,28.7,80,1007,2.06,336,25.9\nS140,2026-06-12T00,23.8,99,1012,1.23,41,25.8\nS140,2026-06-12T01,25.2,96,1013,0.36,167,27.9\nS140,2026-06-12T02,24.9,96,1014,2.63,194,29.1\nS140,2026-06-12T03,25.2,95,1013,2.46,262,27\nS140,2026-06-12T04,26.5,89,1013,2.06,467,22.9\nS140,2026-06-12T05,28.5,77,1012,2.82,543,23.1\nS140,2026-06-12T06,25.8,93,1012,1.51,801,25.4\nS140,2026-06-12T07,26.5,89,1011,1.79,174,25.3\nS140,2026-06-12T08,27.6,74,1009,1.77,262,24.9\nS140,2026-06-12T09,27.6,75,1009,2.07,142,24.6\nS140,2026-06-16T00,24.5,96,1010,1.26,37,25.4\nS140,2026-06-16T01,25.6,96,1010,0.56,137,27\nS140,2026-06-16T02,27.5,89,1010,1.39,358,29.8\nS140,2026-06-16T03,29.5,75,1010,2.02,538,29.2\nS140,2026-06-16T04,30.6,67,1010,2.51,629,29.7\nS140,2026-06-16T05,31,65,1009,2.93,707,29.8\nS140,2026-06-16T06,30.9,61,1009,3.15,762,30\nS140,2026-06-16T07,30.8,62,1008,3.23,509,30.8\nS140,2026-06-16T08,29.7,68,1007,3.62,286,29.4\nS140,2026-06-16T09,29.7,69,1007,3.23,376,30.5\nS140,2026-06-20T00,24.4,99,1010,0.89,43,25.5\nS140,2026-06-20T01,25.7,96,1010,0.57,149,28.1\nS140,2026-06-20T02,26.9,85,1011,2.2,317,29\nS140,2026-06-20T03,25.9,91,1011,1.52,360,28.3\nS140,2026-06-20T04,27.3,84,1011,1.7,409,29.6\nS140,2026-06-20T05,28.6,79,1010,1.48,515,24.5\nS140,2026-06-20T06,30,69,1008,2.33,684,29.7\nS140,2026-06-20T07,30.2,69,1008,2.17,713,29.1\nS140,2026-06-20T08,30.1,70,1007,1.77,610,28.2\nS140,2026-06-20T09,29.7,72,1006,1.65,432,28.2\nS140,2026-06-24T00,24.6,98,1009,0.21,45,22.8\nS140,2026-06-24T01,25.1,98,1009,1.16,77,24.5\nS140,2026-06-24T02,26.5,91,1009,0.78,213,27.8\nS140,2026-06-24T03,28.9,79,1009,0.65,462,28.7\nS140,2026-06-24T04,30.1,72,1009,1.87,639,30.5\nS140,2026-06-24T05,27.4,84,1008,2.98,756,28.1\nS140,2026-06-24T06,29.4,78,1007,2.66,595,26.8\nS140,2026-06-24T07,26.4,89,1007,2.46,556,23.9\nS140,2026-06-24T08,26.9,89,1007,0.82,302,26\nS140,2026-06-24T09,27.2,88,1007,1.62,350,25.2\nS140,2026-06-28T00,25.6,96,1008,1.28,47,26.3\nS140,2026-06-28T01,28.4,85,1008,1.12,204,28.9\nS140,2026-06-28T02,30.2,71,1008,2.12,419,29.3\nS140,2026-06-28T03,31,68,1009,2.49,570,29.8\nS140,2026-06-28T04,31.3,67,1008,2.33,612,30.2\nS140,2026-06-28T05,31.7,65,1007,2.74,678,31.1\nS140,2026-06-28T06,31.2,65,1007,2.94,507,31.2\nS140,2026-06-28T07,31.9,61,1006,3.25,680,30.6\nS140,2026-06-28T08,31.5,61,1005,3.36,463,30.1\nS140,2026-06-28T09,30.7,65,1005,3.57,412,30.3\nS140,2026-07-02T00,24,100,1008,0.94,38,24.1\nS140,2026-07-02T01,25.1,97,1009,0.82,101,25.5\nS140,2026-07-02T02,26.9,89,1009,0.54,267,29\nS140,2026-07-02T03,28.4,79,1009,1.4,402,28.8\nS140,2026-07-02T04,29.3,76,1008,1.77,567,27.1\nS140,2026-07-02T05,30,73,1008,2.26,684,28.2\nS140,2026-07-02T06,28.9,77,1008,2.11,788,28.2\nS140,2026-07-02T07,29.3,73,1007,2.29,473,29.6\nS140,2026-07-02T08,29.3,70,1006,2.24,404,28.3\nS140,2026-07-02T09,29.3,69,1006,1.92,332,29.5\nS140,2026-07-06T00,24.5,99,1010,0.68,39,25.3\nS140,2026-07-06T01,26.7,91,1010,0.49,185,27.4\nS140,2026-07-06T02,28.2,82,1010,1.39,293,29\nS140,2026-07-06T03,29.5,73,1010,2.47,513,29.2\nS140,2026-07-06T04,30.8,67,1009,2.54,708,30.9\nS140,2026-07-06T05,31.3,64,1009,2.77,779,30.7\nS140,2026-07-06T06,30.3,70,1008,2.7,695,31.8\nS140,2026-07-06T07,30.6,70,1008,0.67,558,30.3\nS140,2026-07-06T08,30.6,67,1007,2.3,625,29.3\nS140,2026-07-06T09,27.7,85,1008,0.95,409,27.7\nS140,2026-07-10T00,26.2,91,1009,1.57,43,25.6\nS140,2026-07-10T01,26.7,84,1010,1.71,207,27.8\nS140,2026-07-10T02,28.2,81,1011,1.32,403,27.2\nS140,2026-07-10T03,30.5,68,1010,2.2,604,30.3\nS140,2026-07-10T04,31,65,1010,2.97,695,29.6\nS140,2026-07-10T05,31.3,64,1008,2.85,796,28.9\nS140,2026-07-10T06,31.6,62,1008,2.84,816,28.5\nS140,2026-07-10T07,31.5,61,1007,2.69,766,28.9\nS140,2026-07-10T08,31.4,61,1007,2.74,661,30.1\nS140,2026-07-10T09,30.8,62,1006,2.86,493,27.8\nS140,2026-07-14T00,26.8,86,1008,2.14,37,26.3\nS140,2026-07-14T01,28.2,78,1009,3.22,192,28.1\nS140,2026-07-14T02,29.4,71,1009,3.99,418,28.3\nS140,2026-07-14T03,30.4,67,1009,4.13,599,29.9\nS140,2026-07-14T04,30.8,65,1009,4.32,649,30.5\nS140,2026-07-14T05,31.3,63,1008,4.14,765,28.8\nS140,2026-07-14T06,32.1,57,1008,4.19,750,29.2\nS140,2026-07-14T07,31.8,58,1007,4.25,713,28.5\nS140,2026-07-14T08,31.1,59,1007,3.83,497,29\nS140,2026-07-14T09,30.6,61,1006,3.74,397,28.2\nS140,2026-07-18T00,25.8,95,1009,1.24,41,26.5\nS140,2026-07-18T01,27.9,88,1010,0.82,200,27.8\nS140,2026-07-18T02,29.5,75,1010,2.26,404,29.7\nS140,2026-07-18T03,30.3,70,1010,2.48,552,30.1\nS140,2026-07-18T04,31.1,65,1009,2.58,671,31.4\nS140,2026-07-18T05,31.6,62,1009,2.44,804,29.1\nS140,2026-07-18T06,30.9,61,1008,3.05,843,30.6\nS140,2026-07-18T07,31.2,63,1006,2.98,701,30.5\nS140,2026-07-18T08,31.1,61,1007,2.98,579,29.3\nS140,2026-07-18T09,29.3,74,1007,0.14,334,27.8\nS140,2026-07-22T00,26.8,85,1010,1.92,42,26.4\nS140,2026-07-22T01,28.5,78,1011,1.37,202,28.7\nS140,2026-07-22T02,29.9,69,1011,2.11,438,29.4\nS140,2026-07-22T03,27.7,81,1011,1,492,26.5\nS140,2026-07-22T04,28.3,81,1010,1.07,468,23.7\nS140,2026-07-22T05,29.5,76,1010,1.2,671,24.6\nS140,2026-07-22T06,27.1,84,1010,2.77,587,24.4\nS140,2026-07-22T07,26.8,82,1010,3.79,460,26.5\nS140,2026-07-22T08,27.4,79,1008,2.48,424,27.9\nS140,2026-07-22T09,28,75,1008,1.82,430,27.8\nS140,2026-07-26T00,24.3,99,1007,2.05,38,25.1\nS140,2026-07-26T01,24.8,96,1008,2.6,112,24.9\nS140,2026-07-26T02,25.5,94,1008,0.68,218,27.2\nS140,2026-07-26T03,26.7,91,1008,1.92,334,27.6\nS140,2026-07-26T04,28.2,78,1008,3.12,611,26.4\nS140,2026-07-26T05,27.4,84,1008,2.97,600,25.4\nS140,2026-07-26T06,29,71,1007,4.4,467,28.4\nS140,2026-07-26T07,27.3,79,1006,3.8,397,26.3\nS140,2026-07-26T08,29,71,1006,3.15,575,27.2\nS140,2026-07-26T09,28.3,74,1006,2.48,298,30.1\nS141,2026-04-01T00,25.8,93,1009,1.46,53,26.8\nS141,2026-04-01T01,27.9,82,1010,1.98,265,28.2\nS141,2026-04-01T02,29.4,71,1010,2.19,503,29.2\nS141,2026-04-01T03,30.8,64,1010,2.19,705,28.9\nS141,2026-04-01T04,32,60,1010,2.16,888,30.2\nS141,2026-04-01T05,32.6,57,1009,2.25,937,30\nS141,2026-04-01T06,32.9,54,1008,2.3,912,30.6\nS141,2026-04-01T07,32.6,54,1007,3.08,822,30\nS141,2026-04-01T08,31.4,58,1006,3.02,685,28.3\nS141,2026-04-01T09,30.9,59,1006,2.12,456,27.2\nS141,2026-04-05T00,26.5,88,1008,1.74,57,27.2\nS141,2026-04-05T01,28.4,78,1008,0.21,268,29.4\nS141,2026-04-05T02,30.3,68,1009,0.75,506,28.5\nS141,2026-04-05T03,31.5,61,1009,1,664,28.9\nS141,2026-04-05T04,32.3,58,1008,1.56,775,29.5\nS141,2026-04-05T05,32.4,57,1008,1.66,602,30.1\nS141,2026-04-05T06,32.7,56,1007,2.88,683,29.8\nS141,2026-04-05T07,29.4,69,1006,1.38,685,25.1\nS141,2026-04-05T08,31.1,60,1005,2.04,578,28.7\nS141,2026-04-05T09,30.3,64,1005,1.02,423,26.2\nS141,2026-04-09T00,25,96,1010,1.79,52,25.3\nS141,2026-04-09T01,26,91,1011,1.42,169,27.6\nS141,2026-04-09T02,27.8,84,1012,1.03,430,31\nS141,2026-04-09T03,29.1,79,1012,0.96,595,30.5\nS141,2026-04-09T04,30.1,74,1011,0.55,718,29.3\nS141,2026-04-09T05,31.3,69,1010,0.38,813,29.3\nS141,2026-04-09T06,31.2,68,1010,1.15,865,28.5\nS141,2026-04-09T07,28.3,78,1009,2.44,748,28.5\nS141,2026-04-09T08,28.3,79,1008,1.03,401,27.7\nS141,2026-04-09T09,28.7,78,1008,1.35,344,28.3\nS141,2026-04-13T00,27.1,94,1009,1.19,68,27.4\nS141,2026-04-13T01,28.7,85,1010,2,264,28.9\nS141,2026-04-13T02,30,76,1010,2.6,500,29.3\nS141,2026-04-13T03,30.7,72,1010,3.18,704,29.6\nS141,2026-04-13T04,30.8,69,1010,2.39,736,30.8\nS141,2026-04-13T05,31.4,68,1009,2.55,900,30\nS141,2026-04-13T06,31.1,64,1008,3.19,894,30.3\nS141,2026-04-13T07,31.4,65,1006,2.7,824,31.4\nS141,2026-04-13T08,30.6,70,1006,2.26,682,28.1\nS141,2026-04-13T09,30.3,68,1006,2.33,420,28.1\nS141,2026-04-17T00,27.5,82,1008,1.37,65,28\nS141,2026-04-17T01,28.7,77,1009,1.18,275,29\nS141,2026-04-17T02,30.2,71,1010,1.84,513,29.2\nS141,2026-04-17T03,30.7,70,1010,2.72,697,30.6\nS141,2026-04-17T04,31.1,65,1009,2.84,850,29.3\nS141,2026-04-17T05,30.9,69,1008,2.06,844,31.3\nS141,2026-04-17T06,29.5,72,1008,3.1,827,29.3\nS141,2026-04-17T07,29.9,71,1007,2.42,795,28.3\nS141,2026-04-17T08,30,71,1006,1,682,28\nS141,2026-04-17T09,30.3,67,1005,1.08,431,27.6\nS141,2026-04-21T00,24.2,96,1008,0.49,55,26.3\nS141,2026-04-21T01,25.8,89,1009,0.65,162,26.8\nS141,2026-04-21T02,27.3,81,1009,0.35,349,29.1\nS141,2026-04-21T03,29.4,73,1009,1.03,556,29.3\nS141,2026-04-21T04,30.8,68,1009,0.71,774,28.6\nS141,2026-04-21T05,31.3,66,1008,0.49,818,24.8\nS141,2026-04-21T06,25.7,89,1008,1.55,601,25\nS141,2026-04-21T07,26.8,86,1006,1.66,294,24.2\nS141,2026-04-21T08,27.9,83,1006,0.6,485,24.4\nS141,2026-04-21T09,25.7,86,1006,2,138,24.1\nS141,2026-04-25T00,26.9,91,1008,1.55,72,28.4\nS141,2026-04-25T01,29,81,1008,1.15,287,29.4\nS141,2026-04-25T02,30.5,72,1009,2.19,518,29.1\nS141,2026-04-25T03,31.1,70,1009,2.5,690,30.6\nS141,2026-04-25T04,30.8,70,1009,3.09,772,31.1\nS141,2026-04-25T05,31,69,1008,2.18,771,31.5\nS141,2026-04-25T06,32.7,63,1007,3,944,31.2\nS141,2026-04-25T07,32,64,1006,3.29,786,29.9\nS141,2026-04-25T08,31,68,1005,3.18,644,30.2\nS141,2026-04-25T09,30.3,67,1006,3.06,504,29\nS141,2026-04-29T00,26.9,93,1008,1.2,56,27.9\nS141,2026-04-29T01,27.6,81,1009,2.33,271,29.6\nS141,2026-04-29T02,28.8,80,1009,1.62,380,29.6\nS141,2026-04-29T03,30.4,76,1009,1.99,627,31.1\nS141,2026-04-29T04,31.2,71,1008,2.6,764,31.4\nS141,2026-04-29T05,31.9,65,1008,2.55,923,32.2\nS141,2026-04-29T06,32.5,57,1007,2.49,854,31.6\nS141,2026-04-29T07,32.6,56,1006,2.12,841,30.1\nS141,2026-04-29T08,31.9,58,1005,1.7,651,29.9\nS141,2026-04-29T09,31.4,60,1005,1.5,436,28.6\nS141,2026-05-03T00,26.2,91,1007,1.34,50,28.4\nS141,2026-05-03T01,28.1,85,1008,1.07,246,30.4\nS141,2026-05-03T02,29.6,78,1009,1.39,452,30\nS141,2026-05-03T03,30.7,74,1009,1.12,609,32.4\nS141,2026-05-03T04,31.6,71,1009,1.14,730,32.6\nS141,2026-05-03T05,32.1,70,1008,1.1,809,32.6\nS141,2026-05-03T06,31.9,67,1007,1.65,666,28.6\nS141,2026-05-03T07,27.3,81,1007,1.84,519,24.9\nS141,2026-05-03T08,27.3,83,1006,0.4,272,24.5\nS141,2026-05-03T09,27.4,83,1005,1.38,224,25\nS141,2026-05-07T00,25.8,98,1007,0.92,53,25.7\nS141,2026-05-07T01,27.4,92,1008,0.89,185,29.4\nS141,2026-05-07T02,28.4,84,1008,1.42,346,28\nS141,2026-05-07T03,29.2,80,1008,1.57,511,29\nS141,2026-05-07T04,30.1,76,1007,1.91,750,30.2\nS141,2026-05-07T05,29.6,76,1007,2.25,753,31.7\nS141,2026-05-07T06,29.9,75,1006,1.36,623,32.2\nS141,2026-05-07T07,29,78,1005,1.97,576,29.7\nS141,2026-05-07T08,28.9,78,1004,1.39,352,30.4\nS141,2026-05-07T09,29,78,1003,1.57,361,29.6\nS141,2026-05-11T00,25.8,97,1008,0.57,64,27.6\nS141,2026-05-11T01,28.5,84,1009,0.45,250,30.3\nS141,2026-05-11T02,30.1,73,1009,0.28,459,31.5\nS141,2026-05-11T03,31.2,65,1009,1.02,668,30\nS141,2026-05-11T04,31.8,65,1008,1.34,771,28.8\nS141,2026-05-11T05,31.9,66,1008,1.9,857,27\nS141,2026-05-11T06,29.9,72,1007,0.5,687,31.8\nS141,2026-05-11T07,31,69,1006,1.75,664,32.9\nS141,2026-05-11T08,30.7,70,1005,1.22,582,29.7\nS141,2026-05-11T09,30.3,72,1004,0.65,390,29.3\nS141,2026-05-15T00,24.6,100,1008,1.5,46,25.9\nS141,2026-05-15T01,24.7,100,1008,1.59,68,26.5\nS141,2026-05-15T02,25.1,97,1009,0.61,119,25.2\nS141,2026-05-15T03,25.1,97,1009,1.98,197,25\nS141,2026-05-15T04,25,97,1009,1.44,141,24.9\nS141,2026-05-15T05,24.9,97,1008,1.06,83,25.4\nS141,2026-05-15T06,25.9,94,1007,2.51,192,25.6\nS141,2026-05-15T07,27.4,83,1005,2.97,462,28.1\nS141,2026-05-15T08,28.2,77,1005,2.27,507,27.2\nS141,2026-05-15T09,28.6,74,1005,2.37,457,26.7\nS141,2026-05-19T00,25.9,96,1008,0.51,61,27.3\nS141,2026-05-19T01,28.5,85,1008,0.35,239,30\nS141,2026-05-19T02,29.9,78,1008,0.73,431,30.9\nS141,2026-05-19T03,30.2,77,1008,1.1,434,31\nS141,2026-05-19T04,30.4,76,1008,1.1,412,32.6\nS141,2026-05-19T05,30.8,75,1007,1.13,493,31.9\nS141,2026-05-19T06,29.8,81,1006,1.94,762,30.2\nS141,2026-05-19T07,29.4,85,1006,0.79,619,30.4\nS141,2026-05-19T08,29.4,85,1005,0.88,483,29\nS141,2026-05-19T09,29.7,83,1004,0.22,432,29.3\nS141,2026-05-23T00,26.9,95,1010,0.78,61,27.9\nS141,2026-05-23T01,29.2,82,1011,1.23,231,30\nS141,2026-05-23T02,30.3,74,1011,1.46,466,30.6\nS141,2026-05-23T03,30.9,71,1011,1.56,589,28.2\nS141,2026-05-23T04,30.5,72,1010,2.05,725,30.2\nS141,2026-05-23T05,30.8,70,1010,2.27,798,28.4\nS141,2026-05-23T06,29.1,78,1009,2.67,510,24.8\nS141,2026-05-23T07,29.7,76,1008,1.69,612,26.4\nS141,2026-05-23T08,30.6,70,1008,1.27,618,27.7\nS141,2026-05-23T09,29.8,73,1008,1.15,415,27.8\nS141,2026-05-27T00,26,91,1010,1.38,54,25.7\nS141,2026-05-27T01,27.9,84,1010,1.03,253,29.4\nS141,2026-05-27T02,29.8,74,1011,0.7,460,29.7\nS141,2026-05-27T03,31,68,1011,1.76,626,30.9\nS141,2026-05-27T04,32,63,1010,1.61,793,31\nS141,2026-05-27T05,32.6,58,1010,1.76,765,31.4\nS141,2026-05-27T06,32.5,58,1009,3.19,707,31.2\nS141,2026-05-27T07,32.4,56,1008,2.65,698,29.7\nS141,2026-05-27T08,31.4,60,1008,2.86,597,29.4\nS141,2026-05-27T09,30.7,66,1007,2.33,403,29.6\nS141,2026-05-31T00,27.9,84,1009,2.4,64,28.5\nS141,2026-05-31T01,29.2,78,1009,1.77,249,29.1\nS141,2026-05-31T02,27.8,82,1010,2.16,449,30\nS141,2026-05-31T03,29.6,76,1010,1.25,557,30.7\nS141,2026-05-31T04,31.2,69,1009,1.37,724,31\nS141,2026-05-31T05,32.1,65,1008,1.9,836,29.7\nS141,2026-05-31T06,31,70,1008,1.86,798,30.6\nS141,2026-05-31T07,29.1,77,1008,2.19,603,27.7\nS141,2026-05-31T08,30.2,72,1007,1.96,597,26.7\nS141,2026-05-31T09,30.1,72,1007,1.3,391,26.6\nS141,2026-06-04T00,28,84,1008,2.26,63,28.6\nS141,2026-06-04T01,29.3,80,1009,2.75,218,29.5\nS141,2026-06-04T02,29.5,77,1009,3.25,390,30.3\nS141,2026-06-04T03,30.6,71,1009,3.31,506,30.8\nS141,2026-06-04T04,31.8,66,1008,3.59,747,29\nS141,2026-06-04T05,32.4,65,1008,3.41,827,31.2\nS141,2026-06-04T06,32.6,61,1007,3.77,813,31.5\nS141,2026-06-04T07,32.8,58,1006,4.14,726,30.9\nS141,2026-06-04T08,31.7,60,1006,3.15,632,30.8\nS141,2026-06-04T09,31.8,62,1006,1.1,417,28.7\nS141,2026-06-08T00,27,92,1010,1.46,47,27\nS141,2026-06-08T01,28.4,82,1011,2.1,149,28.6\nS141,2026-06-08T02,28.8,80,1011,2.26,230,30.6\nS141,2026-06-08T03,28.1,85,1011,2.11,290,32\nS141,2026-06-08T05,30.5,73,1009,1.74,681,30.9\nS141,2026-06-08T06,31,62,1009,3.16,688,31.1\nS141,2026-06-08T07,28.7,77,1008,1.25,594,29.8\nS141,2026-06-08T08,29.3,75,1008,1.5,452,28.2\nS141,2026-06-08T09,29,74,1008,2.03,333,24.3\nS141,2026-06-12T00,24.5,96,1012,1.57,34,26\nS141,2026-06-12T01,24.9,97,1013,0.73,160,28.2\nS141,2026-06-12T02,24.7,96,1015,2.84,219,29.5\nS141,2026-06-12T03,25.1,94,1014,2.12,343,30.5\nS141,2026-06-12T04,26.2,90,1014,1.52,414,23.1\nS141,2026-06-12T05,28.1,79,1013,1.87,578,22.7\nS141,2026-06-12T06,26.9,86,1012,1.35,750,25.4\nS141,2026-06-12T07,27.2,81,1011,1.18,223,24.8\nS141,2026-06-12T08,27.8,74,1010,0.85,307,25.3\nS141,2026-06-12T09,27.9,73,1010,1.71,221,25.1\nS141,2026-06-16T00,25.3,95,1011,1.07,36,26.3\nS141,2026-06-16T01,26.2,93,1011,0.39,144,27.1\nS141,2026-06-16T02,27.8,84,1011,1.32,356,28.1\nS141,2026-06-16T03,29.5,74,1011,1.96,544,29.8\nS141,2026-06-16T04,30.1,71,1011,2.51,617,32.5\nS141,2026-06-16T05,30.6,68,1010,2.84,726,32.5\nS141,2026-06-16T06,31,62,1010,3.21,766,32\nS141,2026-06-16T07,30.7,63,1009,3.23,512,32.8\nS141,2026-06-16T08,29.9,67,1008,3.47,359,31.8\nS141,2026-06-16T09,29.8,68,1007,3.08,405,32.1\nS141,2026-06-20T00,26,93,1010,1.59,44,25.9\nS141,2026-06-20T01,26.7,87,1011,0.71,172,29.6\nS141,2026-06-20T02,28.2,81,1011,1.21,335,29\nS141,2026-06-20T03,26.6,86,1012,2.19,488,25.2\nS141,2026-06-20T04,27.7,82,1011,1.32,411,27.5\nS141,2026-06-20T05,29.1,76,1010,2.03,607,29\nS141,2026-06-20T06,30.3,66,1009,2.45,722,29.5\nS141,2026-06-20T07,30.6,66,1008,2.17,731,28.5\nS141,2026-06-20T08,30.5,65,1008,2.03,622,28.4\nS141,2026-06-20T09,30.1,66,1007,2.1,442,29\nS141,2026-06-24T00,24.3,99,1010,0.92,47,24.2\nS141,2026-06-24T01,24.9,99,1010,0.45,62,25.6\nS141,2026-06-24T02,26.5,91,1010,0.3,225,26\nS141,2026-06-24T03,28.9,79,1010,0.83,519,30.8\nS141,2026-06-24T04,29.9,74,1009,1.52,705,29\nS141,2026-06-24T05,27,84,1009,2.47,739,28\nS141,2026-06-24T06,30.1,71,1008,2.18,649,27.1\nS141,2026-06-24T07,27,85,1008,2.62,562,26.5\nS141,2026-06-24T08,27,87,1008,1.7,364,27.1\nS141,2026-06-24T09,28,83,1007,1.12,380,27.9\nS141,2026-06-28T00,26.2,93,1008,0.74,48,26.8\nS141,2026-06-28T01,28.5,83,1009,0.99,201,28.4\nS141,2026-06-28T02,30,71,1009,2.04,425,29.1\nS141,2026-06-28T03,30.7,67,1010,2.44,581,30.3\nS141,2026-06-28T04,31.2,65,1009,2.04,596,29.3\nS141,2026-06-28T05,31.6,64,1008,2.39,633,29.8\nS141,2026-06-28T06,31.4,64,1008,2.44,540,29.9\nS141,2026-06-28T07,31.8,62,1007,2.62,654,29.9\nS141,2026-06-28T08,31.1,63,1006,3.27,444,29.9\nS141,2026-06-28T09,30.7,64,1005,3.35,417,29.2\nS141,2026-07-02T00,24,98,1008,0.65,41,25\nS141,2026-07-02T01,25.3,95,1010,0.27,108,25.8\nS141,2026-07-02T02,27.3,86,1010,0.81,311,27.6\nS141,2026-07-02T03,28.5,78,1010,1.82,491,28.7\nS141,2026-07-02T04,29.1,76,1009,2.07,594,26.9\nS141,2026-07-02T05,29.2,75,1009,2.56,721,27.7\nS141,2026-07-02T06,28.8,74,1008,2.4,767,28.2\nS141,2026-07-02T07,29.3,72,1008,2.62,501,28.1\nS141,2026-07-02T08,29.3,70,1007,2.35,504,29\nS141,2026-07-02T09,29.1,71,1007,1.83,386,27.5\nS141,2026-07-06T00,24.9,95,1010,0.64,41,25.6\nS141,2026-07-06T01,26.5,92,1011,0.32,180,28.5\nS141,2026-07-06T02,27.5,84,1011,2.17,270,29.8\nS141,2026-07-06T03,29.2,77,1011,2.12,544,29.8\nS141,2026-07-06T04,30.3,72,1010,2.61,745,30.2\nS141,2026-07-06T05,30.7,68,1010,2.68,791,30.7\nS141,2026-07-06T06,30.7,67,1009,2.02,739,30.3\nS141,2026-07-06T07,30.9,66,1008,1.98,535,29.4\nS141,2026-07-06T08,29.2,73,1008,2.17,609,29.3\nS141,2026-07-06T09,29.4,77,1008,1.05,415,27.3\nS141,2026-07-10T00,27.1,85,1010,1.82,45,25.8\nS141,2026-07-10T01,28.6,76,1011,2.47,223,27.4\nS141,2026-07-10T02,28.1,78,1011,1.73,403,27.8\nS141,2026-07-10T03,30,68,1011,2.03,573,28.8\nS141,2026-07-10T04,31,63,1010,2.6,712,29.8\nS141,2026-07-10T05,31.3,62,1009,2.55,793,28.6\nS141,2026-07-10T06,31.7,60,1009,3.01,844,28.5\nS141,2026-07-10T07,31.5,60,1008,3.09,764,30.1\nS141,2026-07-10T08,31.3,60,1007,3.11,663,30.1\nS141,2026-07-10T09,30.7,62,1007,2.93,497,27.6\nS141,2026-07-14T00,27,85,1009,2.48,41,27.2\nS141,2026-07-14T01,28,79,1009,3.39,207,27.8\nS141,2026-07-14T02,29.2,73,1010,3.78,417,28.3\nS141,2026-07-14T03,30.2,67,1010,3.72,592,28.7\nS141,2026-07-14T04,30.8,64,1010,3.68,641,29.4\nS141,2026-07-14T05,31.2,63,1009,3.43,742,28.7\nS141,2026-07-14T06,32,58,1008,3.77,768,29.9\nS141,2026-07-14T07,31.7,58,1008,3.8,729,29\nS141,2026-07-14T08,31.2,59,1007,3.44,550,28\nS141,2026-07-14T09,30.7,60,1007,3.44,414,27.7\nS141,2026-07-18T00,27,86,1010,1.75,42,27\nS141,2026-07-18T01,28.6,78,1010,1.9,212,28.2\nS141,2026-07-18T02,29.5,73,1011,2.53,394,28.1\nS141,2026-07-18T03,30.1,68,1011,2.61,542,29.5\nS141,2026-07-18T04,31,63,1010,2.66,710,28.7\nS141,2026-07-18T05,31.6,60,1009,2.55,831,29.6\nS141,2026-07-18T06,32.4,58,1008,2.7,860,29.2\nS141,2026-07-18T07,32.3,56,1007,2.76,757,30.3\nS141,2026-07-18T08,31.7,56,1007,2.75,624,29.2\nS141,2026-07-18T09,30.8,61,1007,1.47,382,26.5\nS141,2026-07-22T00,27.4,80,1010,1.88,44,26.9\nS141,2026-07-22T01,28.8,74,1011,1.68,206,27.7\nS141,2026-07-22T02,29.5,66,1012,2.4,435,29.7\nS141,2026-07-22T03,30.2,66,1011,1.6,549,27.2\nS141,2026-07-22T04,30.1,68,1011,1.12,564,24.4\nS141,2026-07-22T05,30.5,67,1011,1.81,682,24\nS141,2026-07-22T06,27.6,78,1011,3.05,586,24.8\nS141,2026-07-22T07,27.7,73,1010,3.31,516,26.4\nS141,2026-07-22T08,27.9,76,1009,2.25,449,27.4\nS141,2026-07-22T09,28.3,74,1009,2.02,440,26.6\nS141,2026-07-26T00,24.4,97,1008,0.88,38,25.4\nS141,2026-07-26T01,25.4,95,1009,2.37,138,24.2\nS141,2026-07-26T02,25.8,93,1009,0.67,223,26.5\nS141,2026-07-26T03,27.2,86,1009,1.85,374,27.6\nS141,2026-07-26T04,28.4,78,1009,3.06,619,27.1\nS141,2026-07-26T05,27.8,84,1008,1.83,587,24.5\nS141,2026-07-26T06,27.3,79,1008,2.87,500,27.6\nS141,2026-07-26T07,27.9,75,1007,3.41,416,26.4\nS141,2026-07-26T08,28.1,74,1007,3.19,553,27.5\nS141,2026-07-26T09,28.2,76,1006,2.21,369,28.6\nS142,2026-04-01T00,25.7,94,1010,1.57,51,26.9\nS142,2026-04-01T01,27.7,83,1011,2.05,257,28.6\nS142,2026-04-01T02,29.3,72,1011,2.4,496,29.5\nS142,2026-04-01T03,30.6,65,1011,2.45,704,30.5\nS142,2026-04-01T04,31.6,62,1011,2.47,879,30.7\nS142,2026-04-01T05,32.4,59,1010,2.45,963,31.1\nS142,2026-04-01T06,32.5,56,1009,2.33,899,31.2\nS142,2026-04-01T07,32.5,55,1008,3.21,804,29.9\nS142,2026-04-01T08,31.5,58,1006,4.11,625,28.9\nS142,2026-04-01T09,29.5,66,1007,2.33,398,27\nS142,2026-04-05T00,26.8,86,1008,1.84,57,27.9\nS142,2026-04-05T01,28.6,76,1009,0.85,263,30\nS142,2026-04-05T02,30.4,65,1010,0.78,497,31.7\nS142,2026-04-05T03,31.2,61,1010,2.23,675,32.5\nS142,2026-04-05T04,31.4,63,1009,2.06,663,33.6\nS142,2026-04-05T05,32.1,60,1008,2.03,753,33.9\nS142,2026-04-05T06,32.9,54,1008,3.19,727,33.4\nS142,2026-04-05T07,32.1,56,1007,1.9,752,32.6\nS142,2026-04-05T08,31.4,57,1006,3.18,628,31.2\nS142,2026-04-05T09,29.8,70,1006,2.42,458,29\nS142,2026-04-09T00,25.1,96,1011,1.3,55,25.8\nS142,2026-04-09T01,26.3,91,1012,1.28,163,24.9\nS142,2026-04-09T02,27.7,86,1013,0.82,434,26\nS142,2026-04-09T03,28.5,83,1013,1.07,601,28.3\nS142,2026-04-09T04,29.4,80,1012,0.95,755,29.1\nS142,2026-04-09T05,30.3,76,1011,0.45,826,28.2\nS142,2026-04-09T06,30.1,74,1010,2.18,858,27.6\nS142,2026-04-09T07,28.9,79,1010,2.52,788,27.4\nS142,2026-04-09T08,28.6,84,1008,1.74,573,27.4\nS142,2026-04-09T09,28.3,83,1008,1.87,359,27.5\nS142,2026-04-13T00,27.2,93,1010,1.57,66,27.7\nS142,2026-04-13T01,28.9,84,1011,2.53,266,28.5\nS142,2026-04-13T02,29.9,77,1011,3.23,519,30.7\nS142,2026-04-13T03,30.7,71,1011,3.37,719,29\nS142,2026-04-13T04,30.8,71,1011,2.72,668,30.3\nS142,2026-04-13T05,31.4,68,1009,2.09,862,30.2\nS142,2026-04-13T06,31.3,64,1008,2.93,934,31.5\nS142,2026-04-13T07,31.9,62,1007,2.35,859,28.8\nS142,2026-04-13T08,31,67,1007,2.86,685,27.9\nS142,2026-04-13T09,30.1,71,1007,2.49,450,27.6\nS142,2026-04-17T00,26.7,87,1009,1.95,63,28.5\nS142,2026-04-17T01,28.4,79,1010,1.27,259,30.8\nS142,2026-04-17T02,30.2,69,1010,2.66,521,31.1\nS142,2026-04-17T03,30.6,68,1011,3.32,692,33\nS142,2026-04-17T04,30.7,68,1010,3.18,846,31\nS142,2026-04-17T05,31.6,63,1009,3,885,31\nS142,2026-04-17T06,29.1,71,1009,4.11,871,25.4\nS142,2026-04-17T07,30.4,63,1008,3.49,815,28.6\nS142,2026-04-17T08,30.4,66,1007,1.75,681,29.8\nS142,2026-04-17T09,30.5,64,1006,1.22,460,29.1\nS142,2026-04-21T00,24.4,96,1009,0.81,55,25.8\nS142,2026-04-21T01,25.5,88,1010,2.03,138,27\nS142,2026-04-21T02,26.3,85,1010,0.97,233,30.4\nS142,2026-04-21T03,28.3,78,1010,1.04,459,28\nS142,2026-04-21T04,29.7,73,1010,1.16,643,29.9\nS142,2026-04-21T05,30,71,1009,1.47,556,24.9\nS142,2026-04-21T06,25.7,91,1008,0.14,450,26.3\nS142,2026-04-21T07,26.6,88,1007,1.5,233,26.5\nS142,2026-04-21T08,27.6,82,1007,0.81,548,25.5\nS142,2026-04-21T09,26.6,86,1007,0.73,206,24.3\nS142,2026-04-25T00,26.7,92,1008,1.82,67,28.3\nS142,2026-04-25T01,28.7,84,1009,1.25,283,29.1\nS142,2026-04-25T02,30.4,73,1010,2.02,509,29.6\nS142,2026-04-25T03,31.1,71,1010,2.59,704,30.3\nS142,2026-04-25T04,31.2,71,1009,3.03,781,31.4\nS142,2026-04-25T05,30.3,72,1009,2.3,746,31.8\nS142,2026-04-25T06,32.7,65,1007,2.12,907,31.7\nS142,2026-04-25T07,32.2,65,1006,2.75,818,31.7\nS142,2026-04-25T08,30.9,69,1006,3.65,644,30.5\nS142,2026-04-25T09,30,70,1007,2.45,451,28.6\nS142,2026-04-29T00,27.1,92,1008,1.38,62,27.9\nS142,2026-04-29T01,28.5,83,1010,2.38,269,29.2\nS142,2026-04-29T02,28.5,80,1010,2.22,366,30.2\nS142,2026-04-29T03,30,77,1010,2.07,623,31.1\nS142,2026-04-29T04,31,73,1009,2.56,782,31.6\nS142,2026-04-29T05,31.6,68,1008,2.92,912,30.8\nS142,2026-04-29T06,32,62,1008,3.03,876,31.7\nS142,2026-04-29T07,32,60,1006,2.8,823,31.4\nS142,2026-04-29T08,31.4,63,1006,2.65,639,29.4\nS142,2026-04-29T09,30.6,68,1006,1.53,386,27.7\nS142,2026-05-03T00,26.6,88,1008,0.78,47,29.3\nS142,2026-05-03T01,28.3,82,1009,1.55,258,29.9\nS142,2026-05-03T02,29.4,78,1010,1.14,448,30.4\nS142,2026-05-03T03,30.4,75,1010,0.91,627,30.8\nS142,2026-05-03T04,31.2,72,1009,0.35,702,33.1\nS142,2026-05-03T05,31,72,1009,1.15,806,31.7\nS142,2026-05-03T06,30.1,75,1008,2.12,669,26.3\nS142,2026-05-03T07,26.3,92,1007,1.52,460,25.6\nS142,2026-05-03T08,26.7,87,1007,1.57,209,24.1\nS142,2026-05-03T09,26.2,90,1006,1.57,170,25\nS142,2026-05-07T00,26,96,1008,0.47,53,27.3\nS142,2026-05-07T01,27.4,92,1008,1.15,182,29.9\nS142,2026-05-07T02,28.4,84,1009,1.68,343,31.4\nS142,2026-05-07T03,29.1,80,1008,1.98,511,31\nS142,2026-05-07T04,29.5,77,1008,2.84,759,32.8\nS142,2026-05-07T05,28.7,81,1008,2.7,721,32.4\nS142,2026-05-07T06,30.4,75,1007,1.89,720,32.6\nS142,2026-05-07T07,28,84,1006,2.44,580,33.1\nS142,2026-05-07T08,28,84,1005,1.28,364,32.7\nS142,2026-05-07T09,28.7,80,1004,1.86,331,29\nS142,2026-05-11T00,26.2,94,1008,0.94,62,28.6\nS142,2026-05-11T01,28.6,85,1010,0.4,252,31.5\nS142,2026-05-11T02,29.8,76,1010,0.35,450,32.9\nS142,2026-05-11T03,30.5,71,1010,1.9,673,33.5\nS142,2026-05-11T04,30.9,71,1009,1.8,793,34.3\nS142,2026-05-11T05,31.1,71,1009,2.28,879,32.4\nS142,2026-05-11T06,30.4,70,1008,0.89,756,33.5\nS142,2026-05-11T07,30.7,68,1007,1.94,674,29.3\nS142,2026-05-11T08,30.1,71,1006,1.52,547,31.6\nS142,2026-05-11T09,30.1,73,1005,1.16,450,30.1\nS142,2026-05-15T00,24.3,98,1008,1.64,40,25.7\nS142,2026-05-15T01,24.6,98,1009,1.68,48,25.5\nS142,2026-05-15T02,25.3,95,1010,0.47,89,24.4\nS142,2026-05-15T03,25,96,1010,1.86,154,24.6\nS142,2026-05-15T04,25.1,95,1010,1.14,119,24.7\nS142,2026-05-15T05,25.2,96,1008,0.7,46,25.4\nS142,2026-05-15T06,26.1,94,1008,3.62,186,25.3\nS142,2026-05-15T07,26.9,82,1006,3.59,299,27.8\nS142,2026-05-15T08,28.2,75,1006,2.93,568,26\nS142,2026-05-15T09,28.2,73,1006,2.95,449,26.1\nS142,2026-05-19T00,26.7,95,1008,0.49,66,29.3\nS142,2026-05-19T01,28.9,85,1009,0.51,245,31.9\nS142,2026-05-19T02,29.9,79,1009,0.71,366,31.3\nS142,2026-05-19T03,30.2,77,1009,0.97,351,33\nS142,2026-05-19T04,30.4,77,1008,1.12,400,33.8\nS142,2026-05-19T05,30.8,74,1008,1.24,532,33.6\nS142,2026-05-19T06,29.7,80,1007,2.26,743,32.3\nS142,2026-05-19T07,29.6,83,1006,1.2,617,32.6\nS142,2026-05-19T08,29.1,84,1006,1.24,503,29.5\nS142,2026-05-19T09,29.5,82,1005,0.97,411,29.7\nS142,2026-05-23T00,27.3,90,1011,1.17,61,27.7\nS142,2026-05-23T01,29.4,81,1012,1.3,221,30.3\nS142,2026-05-23T02,30.7,71,1012,1.52,469,30.9\nS142,2026-05-23T03,31,67,1012,2.08,569,32.8\nS142,2026-05-23T04,31.5,67,1011,1.85,771,33.8\nS142,2026-05-23T05,31.4,67,1010,2.14,832,31.8\nS142,2026-05-23T06,31,62,1010,1.65,691,32.1\nS142,2026-05-23T07,29.5,74,1009,2.61,545,26.3\nS142,2026-05-23T08,30.6,69,1009,1.39,609,26.2\nS142,2026-05-23T09,30.5,68,1008,0.59,364,26.4\nS142,2026-05-27T00,26.5,84,1011,1.61,58,25.2\nS142,2026-05-27T01,28.4,76,1011,1.39,245,27.6\nS142,2026-05-27T02,30.4,66,1012,0.81,455,31.4\nS142,2026-05-27T03,31.6,61,1012,2,617,32.1\nS142,2026-05-27T04,32.3,59,1011,1.93,775,33.2\nS142,2026-05-27T05,32.9,56,1010,2.44,858,33.6\nS142,2026-05-27T06,33,53,1010,3.67,810,32.8\nS142,2026-05-27T07,33,55,1009,3.93,761,31.6\nS142,2026-05-27T08,32.4,56,1009,3.24,600,32.2\nS142,2026-05-27T09,31,63,1008,2.56,393,30.3\nS142,2026-05-31T00,28.1,82,1010,2.77,61,28.6\nS142,2026-05-31T01,29.3,75,1010,2.19,236,30.3\nS142,2026-05-31T02,28.2,78,1010,1.28,433,31.7\nS142,2026-05-31T03,30,71,1010,0.93,548,33.3\nS142,2026-05-31T04,31.2,67,1010,1.93,728,34.2\nS142,2026-05-31T05,32,64,1009,2.4,840,34.4\nS142,2026-05-31T06,31.3,65,1008,2.59,847,33.4\nS142,2026-05-31T07,30.1,71,1008,1.45,591,28.2\nS142,2026-05-31T08,30.1,71,1008,1.93,579,27.8\nS142,2026-05-31T09,30.5,67,1008,2.64,413,27.6\nS142,2026-06-04T00,29.6,75,1009,3.2,59,29.1\nS142,2026-06-04T01,30,72,1009,3.57,200,31\nS142,2026-06-04T02,30.3,69,1010,3.81,364,30.9\nS142,2026-06-04T03,31.3,65,1010,4.25,490,33.9\nS142,2026-06-04T04,32.4,62,1009,4.55,749,34.3\nS142,2026-06-04T05,33.1,58,1009,4.43,835,33.3\nS142,2026-06-04T06,33.9,53,1008,4.75,838,32.8\nS142,2026-06-04T07,33.7,53,1007,4.78,711,34.3\nS142,2026-06-04T08,33.4,54,1007,3.68,631,32\nS142,2026-06-04T09,32.7,56,1007,2.38,395,31.2\nS142,2026-06-08T00,28.1,80,1011,2.39,43,27.5\nS142,2026-06-08T01,29,77,1012,2.62,135,29.2\nS142,2026-06-08T02,29.6,74,1012,3.05,291,31.6\nS142,2026-06-08T03,28.9,78,1012,2.83,265,33.9\nS142,2026-06-08T04,30.3,72,1011,2.14,542,33.6\nS142,2026-06-08T05,31,67,1010,2.57,678,30.4\nS142,2026-06-08T06,31.7,56,1010,3.43,685,31.5\nS142,2026-06-08T07,30.2,68,1009,1.97,547,32.1\nS142,2026-06-08T08,30.2,67,1009,2.92,481,33.1\nS142,2026-06-08T09,29.9,67,1009,3.4,331,28.1\nS142,2026-06-12T00,24.4,97,1013,1.7,31,26.4\nS142,2026-06-12T01,25.2,95,1014,1.81,182,27.6\nS142,2026-06-12T02,24.9,96,1015,3.42,169,28.9\nS142,2026-06-12T03,25.2,94,1015,2.87,286,24.8\nS142,2026-06-12T04,26.4,90,1015,2.56,432,22.4\nS142,2026-06-12T05,27.7,80,1014,2.48,408,22.7\nS142,2026-06-12T06,25.8,91,1013,1.22,804,24\nS142,2026-06-12T07,26.7,85,1012,1.3,176,25.4\nS142,2026-06-12T08,27.9,72,1011,1.4,335,25.4\nS142,2026-06-12T09,27.8,72,1010,1.95,174,24.8\nS142,2026-06-16T00,25.2,95,1011,1.48,32,26.1\nS142,2026-06-16T01,26.3,91,1012,1.24,139,26.7\nS142,2026-06-16T02,28,81,1012,1.7,350,28.2\nS142,2026-06-16T03,29.4,73,1012,2.24,537,28.7\nS142,2026-06-16T04,30.1,71,1011,2.69,604,30.3\nS142,2026-06-16T05,30.8,66,1011,2.93,723,30.2\nS142,2026-06-16T06,31.2,61,1010,3.67,758,31.7\nS142,2026-06-16T07,30.7,63,1010,3.83,558,28.6\nS142,2026-06-16T08,29.7,69,1009,3.83,327,28.6\nS142,2026-06-16T09,29.7,68,1008,3.62,383,27.2\nS142,2026-06-20T00,25.1,95,1012,1.83,46,26.4\nS142,2026-06-20T01,26.2,91,1012,0.3,127,29.2\nS142,2026-06-20T02,27.6,85,1012,2.06,308,25.6\nS142,2026-06-20T03,26.5,89,1012,2.37,408,26.6\nS142,2026-06-20T04,27.6,83,1012,1.61,434,28\nS142,2026-06-20T05,28.5,76,1011,2.29,553,32.2\nS142,2026-06-20T06,29.6,70,1010,2.52,702,32.7\nS142,2026-06-20T07,29.7,72,1009,2.26,701,31.7\nS142,2026-06-20T08,29.6,73,1008,1.98,613,29\nS142,2026-06-20T09,29.4,71,1008,1.91,440,29.9\nS142,2026-06-24T00,24.8,99,1010,0.16,47,24.5\nS142,2026-06-24T01,25.3,98,1011,1.11,68,27.4\nS142,2026-06-24T02,26.8,89,1011,0.25,219,27.9\nS142,2026-06-24T03,28.8,78,1011,0.65,462,32\nS142,2026-06-24T04,29.6,74,1010,1.74,649,34.4\nS142,2026-06-24T05,27.5,85,1010,2.29,754,33.4\nS142,2026-06-24T06,30,69,1009,3.15,600,25.2\nS142,2026-06-24T07,26.6,88,1009,1.6,535,27.5\nS142,2026-06-24T08,27.3,85,1008,1.08,319,27.5\nS142,2026-06-24T09,28.4,79,1008,1.42,399,28.9\nS142,2026-06-28T00,27.2,87,1009,1.68,48,27.3\nS142,2026-06-28T01,29.4,74,1010,2.06,210,28.5\nS142,2026-06-28T02,30.4,68,1010,2.53,420,30.1\nS142,2026-06-28T03,31,66,1010,2.65,571,32.2\nS142,2026-06-28T04,31.7,62,1010,2.49,672,32\nS142,2026-06-28T05,31.9,60,1009,2.84,618,33.9\nS142,2026-06-28T06,31.8,59,1009,3.24,506,32.4\nS142,2026-06-28T07,32.3,57,1008,3.37,664,32.1\nS142,2026-06-28T08,31.7,58,1007,4.12,452,32.1\nS142,2026-06-28T09,30.8,62,1006,4.1,411,30.2\nS142,2026-07-02T00,24.6,99,1009,0.51,39,24.8\nS142,2026-07-02T01,26,95,1010,0.63,112,25.5\nS142,2026-07-02T02,27.4,87,1010,0.85,268,27.6\nS142,2026-07-02T03,28.1,79,1011,1.96,386,29.3\nS142,2026-07-02T04,28.6,78,1010,2.15,551,30.8\nS142,2026-07-02T05,29,76,1010,2.86,707,28.5\nS142,2026-07-02T06,28.7,76,1009,2.59,777,30.1\nS142,2026-07-02T07,29,73,1009,2.46,538,31.7\nS142,2026-07-02T08,29,72,1008,2.11,497,31.2\nS142,2026-07-02T09,28.9,73,1008,1.66,375,28.3\nS142,2026-07-06T00,25.4,93,1011,1.08,42,25.4\nS142,2026-07-06T01,27.2,87,1012,0.29,196,26.3\nS142,2026-07-06T02,28.5,77,1012,2.17,288,30.8\nS142,2026-07-06T03,29.9,69,1012,2.69,547,28.9\nS142,2026-07-06T04,31,63,1011,2.65,731,31\nS142,2026-07-06T05,31.7,60,1010,2.76,801,32.1\nS142,2026-07-06T06,32.1,58,1010,2.66,691,32.2\nS142,2026-07-06T07,31.7,59,1009,2.63,574,31.3\nS142,2026-07-06T08,30.9,62,1009,3.33,612,26.2\nS142,2026-07-06T09,30.1,68,1009,0.85,412,27.8\nS142,2026-07-10T00,27.4,84,1011,2.37,42,27\nS142,2026-07-10T01,28.2,77,1012,2.49,214,29.3\nS142,2026-07-10T02,29.4,70,1012,2.08,384,27.8\nS142,2026-07-10T03,31,61,1012,3.19,600,31.3\nS142,2026-07-10T04,31,61,1011,3.45,703,32.4\nS142,2026-07-10T05,31.3,61,1010,3.12,804,34.2\nS142,2026-07-10T06,31.7,59,1010,3.2,826,31\nS142,2026-07-10T07,31.6,59,1009,3.1,773,31.3\nS142,2026-07-10T08,31.5,58,1008,3.01,659,32\nS142,2026-07-10T09,31.1,59,1008,3.1,493,29.2\nS142,2026-07-14T00,27.7,81,1010,3.34,37,26.5\nS142,2026-07-14T01,28.8,72,1010,4.25,192,29.3\nS142,2026-07-14T02,29.8,68,1010,4.59,419,29.4\nS142,2026-07-14T03,30.8,62,1011,4.54,592,31.1\nS142,2026-07-14T04,31.2,60,1010,4.79,655,32.7\nS142,2026-07-14T05,31.7,58,1010,4.57,751,31.5\nS142,2026-07-14T06,32.8,52,1009,4.81,785,33.2\nS142,2026-07-14T07,32.2,53,1009,4.71,739,32.8\nS142,2026-07-14T08,31.8,54,1008,4.26,561,29.8\nS142,2026-07-14T09,31.3,56,1008,4.27,412,28.8\nS142,2026-07-18T00,27.3,84,1010,1.84,41,26.3\nS142,2026-07-18T01,28.8,76,1011,1.71,204,28.5\nS142,2026-07-18T02,29.9,69,1011,2.59,389,29.9\nS142,2026-07-18T03,30.7,64,1011,2.5,531,31.3\nS142,2026-07-18T04,31.7,58,1011,2.86,693,32.4\nS142,2026-07-18T05,32,56,1010,2.99,810,31.9\nS142,2026-07-18T06,33.4,51,1009,3.51,836,32\nS142,2026-07-18T07,32.7,52,1008,3.39,721,32.6\nS142,2026-07-18T08,31.7,55,1008,3.65,616,31.5\nS142,2026-07-18T09,31.3,58,1008,2.41,362,24.8\nS142,2026-07-22T00,27.8,77,1011,2.28,41,27.2\nS142,2026-07-22T01,29.3,69,1012,2.05,195,29.4\nS142,2026-07-22T02,30.2,63,1013,2.67,433,31\nS142,2026-07-22T03,30.2,64,1012,1.79,553,32.3\nS142,2026-07-22T04,30.2,65,1012,2.01,566,25.8\nS142,2026-07-22T05,30.5,64,1012,2.36,716,26.2\nS142,2026-07-22T06,27.8,75,1012,3.76,548,25.1\nS142,2026-07-22T07,26.9,81,1011,3.86,455,25.3\nS142,2026-07-22T08,27.5,76,1010,2.47,441,26.5\nS142,2026-07-22T09,28,75,1010,2.1,428,26.9\nS142,2026-07-26T00,24.6,97,1009,2.12,38,25.7\nS142,2026-07-26T01,25.3,95,1010,2.13,116,25.3\nS142,2026-07-26T02,26,93,1010,1.63,231,26.5\nS142,2026-07-26T03,27.6,82,1010,2.76,424,26.7\nS142,2026-07-26T04,26.9,85,1010,3.37,601,25.9\nS142,2026-07-26T05,27.9,81,1009,3.02,648,27\nS142,2026-07-26T06,27.7,77,1009,4.09,493,28.2\nS142,2026-07-26T07,27.5,77,1008,3.61,382,26.9\nS142,2026-07-26T08,28.4,74,1008,3.15,572,29.6\nS142,2026-07-26T09,28.6,72,1007,2.51,327,30\nS143,2026-04-01T00,25.7,92,1009,1.35,52,24.6\nS143,2026-04-01T01,28,81,1010,1.8,264,28.6\nS143,2026-04-01T02,29.7,70,1010,2.18,499,30\nS143,2026-04-01T03,31,63,1011,2.17,693,30.6\nS143,2026-04-01T04,32.3,59,1010,2.17,883,30.9\nS143,2026-04-01T05,33,55,1010,2.39,903,31.9\nS143,2026-04-01T06,33.1,53,1009,2.59,891,29\nS143,2026-04-01T07,32.7,53,1007,2.93,815,30\nS143,2026-04-01T08,31.4,58,1006,2.95,700,29.6\nS143,2026-04-01T09,31.3,59,1006,2.44,457,29.9\nS143,2026-04-05T00,25.9,89,1008,1.7,55,25.8\nS143,2026-04-05T01,28.2,77,1008,0.5,272,30\nS143,2026-04-05T02,30.3,67,1009,0.85,507,30.1\nS143,2026-04-05T03,31.9,60,1009,0.4,644,30\nS143,2026-04-05T04,33.2,54,1009,0.4,811,28.6\nS143,2026-04-05T05,32.9,52,1008,0.78,492,29.4\nS143,2026-04-05T06,33.8,51,1007,1.94,614,31\nS143,2026-04-05T07,28.9,73,1007,3.03,635,28.5\nS143,2026-04-05T08,30.4,66,1006,0.84,522,29\nS143,2026-04-05T09,30,67,1005,0.86,369,26.5\nS143,2026-04-09T00,24.8,91,1010,2,49,25.3\nS143,2026-04-09T01,25.6,93,1011,1.25,164,26.5\nS143,2026-04-09T02,28,83,1012,0.81,400,30.2\nS143,2026-04-09T03,29.5,77,1012,0.57,572,31\nS143,2026-04-09T04,30.5,73,1012,0.35,701,29.2\nS143,2026-04-09T05,31.5,68,1010,0.63,800,30.8\nS143,2026-04-09T06,31.7,64,1010,0.16,866,28.7\nS143,2026-04-09T07,29.7,71,1009,2.52,742,28.4\nS143,2026-04-09T08,27.4,84,1008,1.18,232,28.5\nS143,2026-04-09T09,28.3,81,1008,1.36,296,28.6\nS143,2026-04-13T00,26.7,96,1010,0.67,66,26.2\nS143,2026-04-13T01,28.7,86,1010,1.59,260,29.9\nS143,2026-04-13T02,30.1,77,1010,2.37,478,31.1\nS143,2026-04-13T03,31,71,1010,2.93,689,30.8\nS143,2026-04-13T04,30.7,70,1010,2.03,745,32.1\nS143,2026-04-13T05,31.7,68,1009,2.42,905,31.9\nS143,2026-04-13T06,31.3,64,1008,2.91,854,32.1\nS143,2026-04-13T07,31.4,62,1007,2.44,796,31.6\nS143,2026-04-13T08,30.7,68,1007,1.72,654,28.6\nS143,2026-04-13T09,30.6,68,1006,1.54,371,28.6\nS143,2026-04-17T00,27.2,88,1008,1.32,64,26.6\nS143,2026-04-17T01,29.1,76,1009,1.52,277,29.2\nS143,2026-04-17T02,30.4,70,1010,1.66,500,31.1\nS143,2026-04-17T03,31.2,67,1010,2.59,698,29.9\nS143,2026-04-17T04,31.4,67,1010,2.89,852,30.9\nS143,2026-04-17T05,30.5,71,1009,1.71,801,31.4\nS143,2026-04-17T06,29.9,75,1008,2.01,773,31.2\nS143,2026-04-17T07,30.4,70,1008,2.28,753,28.9\nS143,2026-04-17T08,30.3,70,1007,1.5,676,28.5\nS143,2026-04-17T09,30.4,67,1005,1.33,375,27.7\nS143,2026-04-21T00,24.1,98,1008,0.76,58,26.3\nS143,2026-04-21T01,25.8,93,1009,0.41,160,27.6\nS143,2026-04-21T02,27.9,80,1009,0.46,420,27.7\nS143,2026-04-21T03,29.9,70,1009,1.28,586,27.3\nS143,2026-04-21T04,31.4,65,1009,1.46,803,26.2\nS143,2026-04-21T05,32.1,63,1008,1.16,902,27\nS143,2026-04-21T06,26.6,83,1008,2.47,634,24\nS143,2026-04-21T07,26.8,85,1007,2.17,249,23.9\nS143,2026-04-21T08,27.5,83,1007,0.52,322,24.1\nS143,2026-04-21T09,25.2,90,1007,2.08,112,24.1\nS143,2026-04-25T00,26.8,90,1008,1.27,73,26.1\nS143,2026-04-25T01,29.1,80,1009,1.07,285,30.4\nS143,2026-04-25T02,30.6,72,1010,2.35,515,31.1\nS143,2026-04-25T03,31.3,71,1010,2.5,677,31.6\nS143,2026-04-25T04,30.3,72,1009,3.29,758,30.6\nS143,2026-04-25T05,31,70,1008,2.06,757,32.2\nS143,2026-04-25T06,32.7,64,1007,2.77,944,31.8\nS143,2026-04-25T07,31.3,67,1006,4.07,785,31.7\nS143,2026-04-25T08,31.2,68,1006,2.76,618,30.8\nS143,2026-04-25T09,30.8,69,1006,3.09,516,30.4\nS143,2026-04-29T00,26.5,94,1008,1.36,52,26.5\nS143,2026-04-29T01,27.7,82,1009,1.98,265,30.3\nS143,2026-04-29T02,29.2,80,1010,1.6,363,30\nS143,2026-04-29T03,30.6,74,1010,2.24,624,31.4\nS143,2026-04-29T04,31.4,69,1009,2.48,730,31.9\nS143,2026-04-29T05,32.4,63,1008,2.44,915,32.8\nS143,2026-04-29T06,32.9,58,1007,2.35,815,32.7\nS143,2026-04-29T07,32.8,59,1006,2.04,845,32.7\nS143,2026-04-29T08,32.1,61,1006,1.37,630,30.6\nS143,2026-04-29T09,31.9,61,1005,1.25,432,28.3\nS143,2026-05-03T00,25.8,95,1008,1.63,51,26.3\nS143,2026-05-03T01,27.8,87,1008,0.96,242,29.3\nS143,2026-05-03T02,29.6,78,1009,1.38,475,31.1\nS143,2026-05-03T03,30.8,74,1009,1.24,621,31.6\nS143,2026-05-03T04,31.8,70,1009,1.39,714,31.2\nS143,2026-05-03T05,32.4,66,1008,1.72,776,29.5\nS143,2026-05-03T06,32.9,61,1007,1.57,606,26.4\nS143,2026-05-03T07,27.1,81,1007,3.51,468,25.8\nS143,2026-05-03T08,27.2,84,1006,0.65,199,25.6\nS143,2026-05-03T09,27.2,85,1006,1.63,208,25.8\nS143,2026-05-07T00,25.5,100,1007,0.64,55,25.7\nS143,2026-05-07T01,27.3,93,1008,0.56,174,29.4\nS143,2026-05-07T02,28.4,86,1008,1.5,330,29.8\nS143,2026-05-07T03,29.5,78,1008,1.56,485,30.4\nS143,2026-05-07T04,30.6,73,1008,1.52,703,30.7\nS143,2026-05-07T05,30.5,72,1007,1.92,739,31.2\nS143,2026-05-07T06,29.5,76,1006,0.35,535,31.3\nS143,2026-05-07T07,29.2,80,1006,1.12,515,31.8\nS143,2026-05-07T08,28.9,80,1005,1.32,309,29.8\nS143,2026-05-07T09,29,79,1004,1.41,339,28.3\nS143,2026-05-11T00,25.7,97,1008,0.74,63,25.9\nS143,2026-05-11T01,28.5,84,1009,0.46,246,30.2\nS143,2026-05-11T02,30.3,73,1009,0.36,458,31.5\nS143,2026-05-11T03,31.4,66,1009,0.57,647,31.4\nS143,2026-05-11T04,32.2,64,1009,0.76,764,29.9\nS143,2026-05-11T05,32.5,64,1008,1.25,860,27.7\nS143,2026-05-11T06,29.2,75,1008,0.57,619,30.1\nS143,2026-05-11T07,31.3,68,1006,1.13,602,32.1\nS143,2026-05-11T08,30.7,71,1005,0.61,552,28.2\nS143,2026-05-11T09,30.2,72,1005,0.95,318,27.5\nS143,2026-05-15T00,24.9,100,1008,1.03,46,25.6\nS143,2026-05-15T01,25.1,100,1009,0.64,80,26.6\nS143,2026-05-15T02,25.3,99,1009,1.17,151,25.5\nS143,2026-05-15T03,25.4,94,1010,1.89,216,24.8\nS143,2026-05-15T04,25,98,1009,1.48,170,24.7\nS143,2026-05-15T05,24.9,99,1008,0.96,112,25.2\nS143,2026-05-15T06,26,93,1007,2.11,158,26.3\nS143,2026-05-15T07,27.4,84,1006,2.93,449,28.4\nS143,2026-05-15T08,28.2,78,1005,2.26,496,28.2\nS143,2026-05-15T09,28.6,74,1005,2.19,457,26.7\nS143,2026-05-19T00,25.4,98,1008,0.6,53,25.5\nS143,2026-05-19T01,28.2,86,1009,0.42,223,29.6\nS143,2026-05-19T02,30.1,76,1008,0.74,450,30.7\nS143,2026-05-19T03,30.7,73,1008,1.13,478,31.5\nS143,2026-05-19T04,30.9,73,1008,1.2,425,32.8\nS143,2026-05-19T05,31.2,72,1007,1.11,476,32.9\nS143,2026-05-19T06,30.4,78,1006,2.05,760,32.1\nS143,2026-05-19T07,28.9,87,1006,1.01,578,31.6\nS143,2026-05-19T08,29.2,86,1005,1.1,428,28.6\nS143,2026-05-19T09,29.7,83,1005,0.65,414,25.5\nS143,2026-05-23T00,26.5,97,1010,0.47,57,26.5\nS143,2026-05-23T01,29,87,1011,0.92,226,30\nS143,2026-05-23T02,30.4,74,1011,1.42,454,31.7\nS143,2026-05-23T03,31,72,1011,1.49,570,29.1\nS143,2026-05-23T04,31.5,69,1011,1.86,683,32.2\nS143,2026-05-23T05,28.6,81,1010,2.74,742,31.2\nS143,2026-05-23T06,28.8,79,1010,2.11,315,26\nS143,2026-05-23T07,29.8,76,1009,1.47,627,26.6\nS143,2026-05-23T08,30.6,71,1008,1.31,653,27.6\nS143,2026-05-23T09,28.8,79,1008,1.82,429,27.6\nS143,2026-05-27T00,25.9,93,1011,1.18,49,25.7\nS143,2026-05-27T01,27.9,86,1011,1,247,29.5\nS143,2026-05-27T02,29.8,74,1011,0.76,449,30.3\nS143,2026-05-27T03,31.2,68,1011,1.46,607,31.4\nS143,2026-05-27T04,32.3,61,1011,1.2,783,31.7\nS143,2026-05-27T05,32.8,59,1010,1.21,662,32.3\nS143,2026-05-27T06,32.5,56,1009,2.44,615,31.5\nS143,2026-05-27T07,32.6,55,1009,1.61,624,29.3\nS143,2026-05-27T08,32.3,57,1008,2.04,571,29.5\nS143,2026-05-27T09,31.1,62,1008,2.2,386,28.9\nS143,2026-05-31T00,28,85,1009,2.16,64,26.5\nS143,2026-05-31T01,29.3,78,1009,1.98,249,30.8\nS143,2026-05-31T02,28.1,83,1010,2.6,448,29.8\nS143,2026-05-31T03,29.5,78,1010,1.72,554,30.1\nS143,2026-05-31T04,31.3,70,1009,1.38,706,30.6\nS143,2026-05-31T05,32.4,65,1009,1.64,821,31.3\nS143,2026-05-31T06,31.4,70,1008,1.38,756,29.8\nS143,2026-05-31T07,29.8,76,1008,1.94,553,26.5\nS143,2026-05-31T08,29.3,77,1007,1.1,582,25.9\nS143,2026-05-31T09,29.9,74,1007,0.46,343,26.4\nS143,2026-06-04T00,28.3,87,1008,1.92,62,27.5\nS143,2026-06-04T01,29.5,78,1009,2.66,228,29\nS143,2026-06-04T02,29.8,77,1010,3.4,391,29.2\nS143,2026-06-04T03,30.7,71,1009,3.31,500,30.6\nS143,2026-06-04T04,32,66,1009,3.49,740,29.1\nS143,2026-06-04T05,32.6,65,1008,3.08,817,31.4\nS143,2026-06-04T06,32.8,62,1007,3.57,781,30.4\nS143,2026-06-04T07,33,59,1006,3.67,723,30.9\nS143,2026-06-04T08,32.5,60,1006,2.9,615,29.2\nS143,2026-06-04T09,31.1,66,1007,0.5,407,28\nS143,2026-06-08T00,26.4,96,1010,0.66,50,26.7\nS143,2026-06-08T01,28.1,87,1011,1.55,156,29.5\nS143,2026-06-08T02,28.4,84,1011,1.93,207,31.4\nS143,2026-06-08T03,27.7,89,1011,2.17,324,30.8\nS143,2026-06-08T04,29.4,82,1010,0.86,461,32\nS143,2026-06-08T05,30.6,75,1010,1.62,665,30.1\nS143,2026-06-08T06,31.4,62,1010,2.77,663,29.1\nS143,2026-06-08T07,28.8,76,1008,2.14,629,30.7\nS143,2026-06-08T08,28.7,79,1009,1,424,26.9\nS143,2026-06-08T09,28.9,76,1008,1.42,340,23.3\nS143,2026-06-12T00,24.5,97,1013,1.72,38,25.7\nS143,2026-06-12T01,25.1,98,1014,1.08,146,28.6\nS143,2026-06-12T02,24.9,96,1015,2.2,243,29.6\nS143,2026-06-12T03,25.2,94,1014,1.57,324,31\nS143,2026-06-12T04,26.5,88,1014,1.37,421,23.6\nS143,2026-06-12T05,28.9,75,1013,1.95,660,22.8\nS143,2026-06-12T06,27.7,81,1013,1.56,719,24.8\nS143,2026-06-12T07,27.5,79,1012,1.53,249,24.5\nS143,2026-06-12T08,27.9,73,1011,1.28,256,25.4\nS143,2026-06-12T09,28,71,1010,1.66,228,25.1\nS143,2026-06-16T00,25.1,98,1011,0.92,35,26.2\nS143,2026-06-16T01,26,97,1011,0.05,140,27.2\nS143,2026-06-16T02,27.6,88,1012,1.31,340,28.1\nS143,2026-06-16T03,29.5,74,1011,1.8,530,28.6\nS143,2026-06-16T04,30.4,69,1011,2.34,628,31.5\nS143,2026-06-16T05,30.7,68,1010,2.9,704,31.5\nS143,2026-06-16T06,30.9,62,1010,3.17,749,30.6\nS143,2026-06-16T07,30.5,65,1009,3.06,484,29.1\nS143,2026-06-16T08,30.1,67,1008,3.59,355,29.9\nS143,2026-06-16T09,29.8,68,1008,3.08,400,29.5\nS143,2026-06-20T00,26,93,1011,1,39,25.7\nS143,2026-06-20T01,26.9,89,1011,0.99,189,29.5\nS143,2026-06-20T02,28.7,79,1012,1.11,328,30.4\nS143,2026-06-20T03,26.7,85,1012,1.87,483,26.9\nS143,2026-06-20T04,28.1,79,1011,1.18,395,27\nS143,2026-06-20T05,29.6,74,1011,1.35,590,29\nS143,2026-06-20T06,30.9,63,1010,1.99,705,29.1\nS143,2026-06-20T07,31.3,62,1008,1.75,720,29.9\nS143,2026-06-20T08,31.4,62,1008,1.59,611,28.5\nS143,2026-06-20T09,30.8,63,1007,1.82,435,27.9\nS143,2026-06-24T00,24.1,99,1010,1.17,44,24.7\nS143,2026-06-24T01,24.7,99,1010,0.74,62,25.3\nS143,2026-06-24T02,26.3,93,1010,0.05,208,26\nS143,2026-06-24T03,28.9,80,1010,0.82,514,30.4\nS143,2026-06-24T04,30.4,72,1010,1.55,707,28.3\nS143,2026-06-24T05,28.3,81,1009,2.82,772,28.5\nS143,2026-06-24T06,30.2,72,1008,1.57,654,29.9\nS143,2026-06-24T07,27.4,83,1008,2.96,592,28\nS143,2026-06-24T08,26.6,89,1008,1.86,373,26\nS143,2026-06-24T09,27.4,86,1008,1.41,344,27.7\nS143,2026-06-28T00,25.4,97,1009,0.78,44,26.5\nS143,2026-06-28T01,27.8,90,1009,0.54,187,29\nS143,2026-06-28T02,30.1,71,1009,1.79,420,29\nS143,2026-06-28T03,30.9,66,1010,2.35,572,31.1\nS143,2026-06-28T04,31.1,65,1009,2.07,532,30.3\nS143,2026-06-28T05,31.7,64,1009,2.34,635,31.2\nS143,2026-06-28T06,31.6,64,1008,2.45,544,30.1\nS143,2026-06-28T07,32,62,1007,2.54,639,30.5\nS143,2026-06-28T08,31.4,63,1006,3.09,439,30.6\nS143,2026-06-28T09,31,63,1006,3.27,409,29.5\nS143,2026-07-02T00,23.7,99,1009,0.84,43,24.5\nS143,2026-07-02T01,24.8,95,1010,0.43,89,25.3\nS143,2026-07-02T02,27.2,85,1010,0.85,300,26.6\nS143,2026-07-02T03,29,76,1010,1.54,488,27.7\nS143,2026-07-02T04,29.8,73,1009,1.93,619,27.4\nS143,2026-07-02T05,30.5,71,1009,2.29,743,27.3\nS143,2026-07-02T06,29,74,1009,2.37,757,28.4\nS143,2026-07-02T07,29.7,70,1008,2.2,469,28\nS143,2026-07-02T08,29.2,68,1008,2.45,445,28.4\nS143,2026-07-02T09,29.4,69,1007,1.79,360,27.5\nS143,2026-07-06T00,24.8,97,1011,0.51,37,25\nS143,2026-07-06T01,26.5,91,1011,0,159,29\nS143,2026-07-06T02,27.4,84,1011,2.03,245,28.7\nS143,2026-07-06T03,29.3,76,1011,1.95,523,31\nS143,2026-07-06T04,30.5,70,1010,2.7,739,29.7\nS143,2026-07-06T05,31,67,1010,2.87,794,30\nS143,2026-07-06T06,30.9,66,1010,2.48,739,31.2\nS143,2026-07-06T07,31.3,65,1009,1.28,512,29.8\nS143,2026-07-06T08,30.2,67,1009,1.7,595,30.7\nS143,2026-07-06T09,29.7,70,1008,0.95,400,27.5\nS143,2026-07-10T00,26.8,87,1010,1.63,44,25.8\nS143,2026-07-10T01,28.8,77,1011,2.06,218,28.5\nS143,2026-07-10T02,27.9,81,1012,2.34,416,28.8\nS143,2026-07-10T03,29.5,72,1011,2.13,551,31\nS143,2026-07-10T04,31,64,1011,2.24,708,31.2\nS143,2026-07-10T05,31.5,62,1010,2.23,766,29.2\nS143,2026-07-10T06,32,60,1009,2.41,833,29.3\nS143,2026-07-10T07,31.9,61,1008,2.77,757,28.9\nS143,2026-07-10T08,31.7,61,1008,2.89,653,29.9\nS143,2026-07-10T09,31.2,60,1008,2.82,487,27.7\nS143,2026-07-14T00,26.7,87,1009,2.16,39,26.6\nS143,2026-07-14T01,28,80,1010,3.28,202,28.4\nS143,2026-07-14T02,28.8,76,1010,3.76,411,28.5\nS143,2026-07-14T03,30.2,70,1010,3.79,580,29\nS143,2026-07-14T04,30.8,66,1010,3.6,606,30.4\nS143,2026-07-14T05,31.4,63,1009,3.29,740,29.9\nS143,2026-07-14T06,32.2,58,1009,3.48,729,30.9\nS143,2026-07-14T07,31.9,59,1008,3.66,699,28.1\nS143,2026-07-14T08,31.3,60,1008,3.53,501,26.4\nS143,2026-07-14T09,30.7,60,1008,3.51,384,27\nS143,2026-07-18T00,26.7,88,1010,1.86,41,25.8\nS143,2026-07-18T01,28.5,79,1011,1.86,210,29.2\nS143,2026-07-18T02,29.7,72,1011,2.49,401,30\nS143,2026-07-18T03,30.3,66,1011,2.8,528,29.5\nS143,2026-07-18T04,31.3,62,1010,2.8,694,31.3\nS143,2026-07-18T05,32,58,1010,2.79,825,30.5\nS143,2026-07-18T06,32.7,56,1009,2.97,854,30.5\nS143,2026-07-18T07,32.6,55,1008,3.09,749,30\nS143,2026-07-18T08,32.4,55,1008,2.66,604,29.7\nS143,2026-07-18T09,30,63,1008,1.35,364,27.4\nS143,2026-07-22T00,27.3,79,1011,1.9,44,26.2\nS143,2026-07-22T01,29.2,70,1012,1.59,202,27.6\nS143,2026-07-22T02,30.6,62,1012,2.61,428,28.9\nS143,2026-07-22T03,30.6,62,1012,1.29,515,27.7\nS143,2026-07-22T04,30,68,1011,0.79,509,26.9\nS143,2026-07-22T05,30.5,68,1011,0.96,651,24.2\nS143,2026-07-22T06,28.1,76,1011,2.77,626,24.8\nS143,2026-07-22T07,28.1,74,1011,3.18,524,26.5\nS143,2026-07-22T08,28.2,74,1009,2.16,451,26.9\nS143,2026-07-22T09,28.8,72,1009,1.88,436,26.1\nS143,2026-07-26T00,24.1,98,1008,1.22,37,25.6\nS143,2026-07-26T01,25.4,96,1009,2.42,131,24.6\nS143,2026-07-26T02,25.8,95,1010,0.38,220,26\nS143,2026-07-26T03,26.9,88,1009,1.6,295,27.7\nS143,2026-07-26T04,28.9,76,1009,2.95,617,27.5\nS143,2026-07-26T05,27,86,1009,1.91,506,24.5\nS143,2026-07-26T06,26.9,86,1009,3.5,478,26.9\nS143,2026-07-26T07,27.9,78,1007,2.62,402,26.2\nS143,2026-07-26T08,29.2,70,1007,2.98,567,27.6\nS143,2026-07-26T09,28.5,74,1007,2.28,366,27.5\nS144,2026-04-01T00,26.4,89,1010,2.04,53,25.7\nS144,2026-04-01T01,28,79,1011,2.55,259,26.3\nS144,2026-04-01T02,29.3,71,1011,2.55,500,27\nS144,2026-04-01T03,30.4,65,1011,2.52,710,29\nS144,2026-04-01T04,31.5,60,1011,2.55,885,32.4\nS144,2026-04-01T05,32.1,57,1010,2.86,961,32.5\nS144,2026-04-01T06,32.5,53,1009,2.78,925,31.1\nS144,2026-04-01T07,32.3,54,1008,3.94,818,32.3\nS144,2026-04-01T08,31.5,58,1006,3.92,648,31.9\nS144,2026-04-01T09,30.7,58,1006,2.68,452,28.8\nS144,2026-04-05T00,27.2,85,1008,1.77,57,26.2\nS144,2026-04-05T01,28.7,75,1009,0.71,259,26.7\nS144,2026-04-05T02,30.4,66,1009,0.76,500,27.9\nS144,2026-04-05T03,31.3,59,1010,1.63,681,29.5\nS144,2026-04-05T04,31.5,60,1009,2.06,724,30.8\nS144,2026-04-05T05,32.1,59,1008,2.41,744,31.4\nS144,2026-04-05T06,31.8,57,1008,3.15,771,31.7\nS144,2026-04-05T07,31,60,1007,1.22,745,30\nS144,2026-04-05T08,30.7,63,1006,2.74,613,29.7\nS144,2026-04-05T09,30.2,66,1006,2.55,464,28.1\nS144,2026-04-09T00,25.5,95,1011,2.06,55,26\nS144,2026-04-09T01,26.5,90,1012,0.79,169,26.1\nS144,2026-04-09T02,27.4,87,1013,1.46,437,27\nS144,2026-04-09T03,28.2,84,1013,1.37,600,27.7\nS144,2026-04-09T04,29.1,80,1012,1.05,724,29.2\nS144,2026-04-09T05,29.9,78,1011,0.6,816,27.7\nS144,2026-04-09T06,29.2,82,1010,2.45,853,27.5\nS144,2026-04-09T07,27,92,1010,1.91,747,27.5\nS144,2026-04-09T08,28.1,84,1009,1.23,569,27.5\nS144,2026-04-09T09,28.3,81,1008,1.9,381,28.2\nS144,2026-04-13T00,27.8,90,1010,1.74,67,26.8\nS144,2026-04-13T01,28.9,81,1011,2.61,264,28.1\nS144,2026-04-13T02,29.7,77,1011,3.05,509,30.6\nS144,2026-04-13T03,30.4,72,1011,3.36,708,31.4\nS144,2026-04-13T04,30.6,72,1011,2.68,712,32.3\nS144,2026-04-13T05,31,70,1009,1.98,880,32.8\nS144,2026-04-13T06,31,65,1008,3.26,906,32.7\nS144,2026-04-13T07,31.5,64,1007,3.08,839,30.3\nS144,2026-04-13T08,30.7,69,1007,3.19,704,28.9\nS144,2026-04-13T09,30.1,69,1007,3.36,462,28.8\nS144,2026-04-17T00,27.7,78,1009,2.01,64,26.9\nS144,2026-04-17T01,29,73,1010,1.05,269,27.8\nS144,2026-04-17T02,30.5,66,1010,2.57,515,29.6\nS144,2026-04-17T03,31.1,63,1011,2.95,689,31.8\nS144,2026-04-17T04,31.3,62,1010,2.83,839,31.2\nS144,2026-04-17T05,31.9,59,1009,2.45,885,30.7\nS144,2026-04-17T06,29.9,66,1009,3.55,862,25.7\nS144,2026-04-17T07,30.5,64,1008,2.68,811,28.6\nS144,2026-04-17T08,31,61,1007,1.31,673,29.1\nS144,2026-04-17T09,31,60,1006,0.52,472,27.8\nS144,2026-04-21T00,24.8,94,1009,1.15,50,26.1\nS144,2026-04-21T01,25.7,88,1010,1.07,157,27.1\nS144,2026-04-21T02,26.7,83,1010,0.05,267,28.3\nS144,2026-04-21T03,28.4,79,1010,0.87,516,28.8\nS144,2026-04-21T04,29.7,75,1010,0.88,722,26.9\nS144,2026-04-21T05,29.7,77,1009,1.72,700,25.1\nS144,2026-04-21T06,25.8,90,1008,0.38,577,25.4\nS144,2026-04-21T07,27.1,85,1007,2.02,327,25.8\nS144,2026-04-21T08,27.7,86,1007,0.79,627,25.4\nS144,2026-04-21T09,26.4,87,1007,1.17,156,24.5\nS144,2026-04-25T00,27.6,88,1008,2.17,70,26.8\nS144,2026-04-25T01,29.2,79,1009,1.77,285,28.1\nS144,2026-04-25T02,30.6,70,1010,2.41,514,30.4\nS144,2026-04-25T03,31.1,68,1010,2.87,692,29.9\nS144,2026-04-25T04,31.1,67,1010,3.19,772,31.4\nS144,2026-04-25T05,31.2,65,1009,2.83,775,30.6\nS144,2026-04-25T06,32.9,58,1008,3.25,923,32.4\nS144,2026-04-25T07,32.9,56,1006,3.29,787,30.7\nS144,2026-04-25T08,32,60,1006,3.96,664,30.7\nS144,2026-04-25T09,30.1,65,1007,3.49,473,28.8\nS144,2026-04-29T00,27.7,89,1008,1.55,59,27.1\nS144,2026-04-29T01,28.4,76,1010,2.77,271,28.1\nS144,2026-04-29T02,28.5,81,1010,2.47,396,29.5\nS144,2026-04-29T03,29.8,77,1010,2.22,625,30.4\nS144,2026-04-29T04,30.6,73,1009,2.98,795,32.3\nS144,2026-04-29T05,31.1,68,1008,3.15,923,33\nS144,2026-04-29T06,31.7,62,1008,3.13,893,33.1\nS144,2026-04-29T07,31.8,60,1007,2.98,826,33.3\nS144,2026-04-29T08,31.4,63,1006,3.07,664,31.9\nS144,2026-04-29T09,30.9,65,1006,2.5,435,28.6\nS144,2026-05-03T00,27.4,81,1008,1.1,49,26.6\nS144,2026-05-03T01,28.9,76,1009,1.56,247,27.8\nS144,2026-05-03T02,30.1,70,1010,1.61,424,28.7\nS144,2026-05-03T03,31.2,66,1010,1.38,592,31.4\nS144,2026-05-03T04,32,63,1009,1.27,734,29.3\nS144,2026-05-03T05,32,63,1009,1.49,830,29.6\nS144,2026-05-03T06,31.5,63,1008,1.82,710,26.9\nS144,2026-05-03T07,27.7,84,1007,1.35,534,26.2\nS144,2026-05-03T08,27.6,83,1007,1.52,318,25.2\nS144,2026-05-03T09,27.5,83,1006,1.27,228,25.5\nS144,2026-05-07T00,26.6,93,1008,0.64,50,26.3\nS144,2026-05-07T01,27.7,89,1008,1.45,190,27.7\nS144,2026-05-07T02,28.3,84,1009,1.44,352,30.1\nS144,2026-05-07T03,28.9,80,1008,1.55,537,30.7\nS144,2026-05-07T04,29.3,77,1008,2.81,774,30.8\nS144,2026-05-07T05,28.6,81,1008,2.52,745,30.2\nS144,2026-05-07T06,29.9,73,1007,1.94,722,29.2\nS144,2026-05-07T07,27.9,85,1006,1.52,598,31.5\nS144,2026-05-07T08,28.4,83,1005,0.92,385,30.3\nS144,2026-05-07T09,28.8,79,1004,1.42,375,29.7\nS144,2026-05-11T00,26.6,93,1008,0.68,63,27.3\nS144,2026-05-11T01,28.6,85,1010,0.4,247,28.5\nS144,2026-05-11T02,29.8,77,1010,0,453,28.1\nS144,2026-05-11T03,30.5,71,1010,1.39,677,28.4\nS144,2026-05-11T04,30.8,69,1009,1.76,769,31.3\nS144,2026-05-11T05,30.9,68,1009,2.38,849,27.5\nS144,2026-05-11T06,30.3,71,1008,1.27,763,30\nS144,2026-05-11T07,30.6,69,1007,2.58,706,30.8\nS144,2026-05-11T08,30,73,1006,2.21,596,30.3\nS144,2026-05-11T09,29.9,75,1005,1.94,448,29.9\nS144,2026-05-15T00,24.9,98,1008,1.9,43,26.2\nS144,2026-05-15T01,24.8,99,1009,2.55,50,25.2\nS144,2026-05-15T02,25.3,96,1010,1.42,86,24.6\nS144,2026-05-15T03,25.3,95,1010,2.14,161,24.2\nS144,2026-05-15T04,25.4,94,1010,1.2,110,25\nS144,2026-05-15T05,25.4,96,1008,1.03,59,25.1\nS144,2026-05-15T06,26.3,91,1008,3.89,224,25.1\nS144,2026-05-15T07,27.4,81,1006,3.92,437,26.6\nS144,2026-05-15T08,28.2,75,1006,3.01,514,26.2\nS144,2026-05-15T09,28.3,74,1005,3.1,444,26.1\nS144,2026-05-19T00,27.5,87,1008,0.98,67,27.5\nS144,2026-05-19T01,29.1,81,1009,0.79,250,28.1\nS144,2026-05-19T02,29.8,78,1009,0.96,392,29\nS144,2026-05-19T03,30,78,1009,1.1,378,30.7\nS144,2026-05-19T04,30.1,78,1008,1.05,400,31.2\nS144,2026-05-19T05,30.5,76,1008,0.93,520,31.1\nS144,2026-05-19T06,31,77,1007,1.55,757,31.4\nS144,2026-05-19T07,29.8,85,1006,0.67,661,32.4\nS144,2026-05-19T08,29.5,85,1006,0.72,522,30.1\nS144,2026-05-19T09,29.6,83,1005,1.01,442,28.8\nS144,2026-05-23T00,28,87,1011,1.18,63,27.5\nS144,2026-05-23T01,29.7,77,1012,1.63,234,28.4\nS144,2026-05-23T02,30.6,70,1012,1.65,472,30.7\nS144,2026-05-23T03,30.9,67,1012,1.75,599,31.6\nS144,2026-05-23T04,31.1,67,1011,1.83,755,27.9\nS144,2026-05-23T05,31.2,64,1010,2.02,819,29.6\nS144,2026-05-23T06,30.6,64,1010,2.75,681,28.7\nS144,2026-05-23T07,29.9,73,1009,2.66,591,26.7\nS144,2026-05-23T08,30.9,66,1009,1.37,569,26.5\nS144,2026-05-23T09,30.6,68,1008,0.83,386,26.8\nS144,2026-05-27T00,27.1,81,1011,1.71,55,25.2\nS144,2026-05-27T01,28.8,73,1011,1.57,249,28.4\nS144,2026-05-27T02,30.5,65,1012,0.87,462,28.7\nS144,2026-05-27T03,31.5,61,1012,1.98,632,28.9\nS144,2026-05-27T04,32.4,57,1011,1.68,788,31.4\nS144,2026-05-27T05,33.1,53,1010,2.42,837,31.2\nS144,2026-05-27T06,33.4,54,1010,4.37,789,31\nS144,2026-05-27T07,33.3,52,1009,4.14,753,30.8\nS144,2026-05-27T08,32.4,55,1009,3.53,610,30.6\nS144,2026-05-27T09,31.5,60,1008,2.8,407,29\nS144,2026-05-31T00,28.3,80,1010,2.77,62,27.6\nS144,2026-05-31T01,29.5,73,1010,1.96,243,30.2\nS144,2026-05-31T02,28.8,76,1011,1.79,441,31.2\nS144,2026-05-31T03,30.3,69,1010,0.35,554,30.8\nS144,2026-05-31T04,31.6,64,1010,1.22,734,31.1\nS144,2026-05-31T05,32.3,61,1009,2.06,843,29.5\nS144,2026-05-31T06,31.8,63,1009,2.55,826,31.9\nS144,2026-05-31T07,30.8,67,1008,2.1,623,28.1\nS144,2026-05-31T08,30.5,68,1008,2.54,588,27.7\nS144,2026-05-31T09,30.6,67,1008,2.23,427,27.4\nS144,2026-06-04T00,29.1,77,1009,3.02,61,27.9\nS144,2026-06-04T01,29.8,75,1010,3.27,200,29.7\nS144,2026-06-04T02,30.3,69,1010,3.64,374,30.2\nS144,2026-06-04T03,31.1,66,1010,3.76,504,31.5\nS144,2026-06-04T04,32.2,63,1009,4.27,743,31.5\nS144,2026-06-04T05,32.9,59,1009,4.13,831,30.3\nS144,2026-06-04T06,33.5,54,1008,4.51,831,31.1\nS144,2026-06-04T07,33.4,54,1007,4.97,716,31\nS144,2026-06-04T08,33.2,54,1007,3.67,634,31.6\nS144,2026-06-04T09,32.9,55,1007,1.95,412,29.2\nS144,2026-06-08T00,28.1,82,1011,2.26,42,27.5\nS144,2026-06-08T01,28.9,78,1012,2.95,133,28.3\nS144,2026-06-08T02,29.1,78,1012,3,249,30.3\nS144,2026-06-08T03,28.6,82,1012,2.3,251,32.4\nS144,2026-06-08T04,30,74,1011,1.94,588,30.3\nS144,2026-06-08T05,30.8,68,1010,1.99,678,30.5\nS144,2026-06-08T06,30.4,64,1010,3.65,706,31.5\nS144,2026-06-08T07,29.5,73,1009,0.85,535,30.4\nS144,2026-06-08T08,30.1,68,1009,2.71,467,29.9\nS144,2026-06-08T09,29.2,71,1009,3.31,310,27.1\nS144,2026-06-12T00,25.2,94,1013,1.6,27,26.3\nS144,2026-06-12T01,25.1,96,1014,1.96,169,28.2\nS144,2026-06-12T02,25,96,1015,3.53,184,29.4\nS144,2026-06-12T03,25.3,93,1015,3.06,341,25.6\nS144,2026-06-12T04,26.3,90,1015,2.4,399,23.4\nS144,2026-06-12T05,27.5,81,1014,1.93,465,22.9\nS144,2026-06-12T06,26.4,89,1013,1.55,766,25.5\nS144,2026-06-12T07,26.9,82,1012,0.86,190,26.1\nS144,2026-06-12T08,28,73,1011,0.9,347,25\nS144,2026-06-12T09,28,72,1010,1.63,206,25.3\nS144,2026-06-16T00,25.9,91,1011,1.66,34,26.4\nS144,2026-06-16T01,26.8,85,1012,1.05,138,26.6\nS144,2026-06-16T02,28.2,77,1012,1.57,357,27.4\nS144,2026-06-16T03,29.5,71,1012,2.08,539,29\nS144,2026-06-16T04,30.2,70,1012,2.66,594,30\nS144,2026-06-16T05,31.1,63,1011,2.77,727,29.6\nS144,2026-06-16T06,31.5,59,1010,3.59,766,30.2\nS144,2026-06-16T07,30.8,62,1010,3.68,524,29.4\nS144,2026-06-16T08,30,67,1009,3.67,353,29.5\nS144,2026-06-16T09,30,67,1008,3.46,391,28.3\nS144,2026-06-20T00,26.5,84,1011,2.28,47,25.9\nS144,2026-06-20T01,26.9,84,1012,0.74,148,28.9\nS144,2026-06-20T02,28,81,1012,1.71,333,26.8\nS144,2026-06-20T03,27,85,1012,3.03,468,25.9\nS144,2026-06-20T04,27.6,83,1012,1.74,424,26.6\nS144,2026-06-20T05,28.4,77,1011,2.8,606,30.1\nS144,2026-06-20T06,29.6,70,1010,2.82,722,30.8\nS144,2026-06-20T07,29.7,70,1009,2.46,724,30.6\nS144,2026-06-20T08,29.6,71,1008,2.44,621,27.4\nS144,2026-06-20T09,29.4,69,1008,2.21,442,27.6\nS144,2026-06-24T00,24.9,98,1010,0.45,48,24.6\nS144,2026-06-24T01,25.5,99,1011,0.66,62,26.3\nS144,2026-06-24T02,26.9,89,1011,0.4,231,29.6\nS144,2026-06-24T03,28.7,80,1011,0.7,506,30.3\nS144,2026-06-24T04,29.3,76,1010,1.26,687,30.9\nS144,2026-06-24T05,27.8,83,1010,2.24,703,30.4\nS144,2026-06-24T06,30,68,1009,3.32,631,25.6\nS144,2026-06-24T07,27,85,1009,2.08,520,27.4\nS144,2026-06-24T08,27.3,85,1008,1.95,355,27.4\nS144,2026-06-24T09,28.3,80,1008,1.4,400,27.7\nS144,2026-06-28T00,27.9,82,1009,1.59,49,26.9\nS144,2026-06-28T01,29.4,72,1010,1.92,210,28.3\nS144,2026-06-28T02,30.4,67,1010,2.26,420,29.3\nS144,2026-06-28T03,31.1,63,1010,2.41,581,29.9\nS144,2026-06-28T04,31.9,61,1010,2.22,662,30.1\nS144,2026-06-28T05,32.1,59,1009,2.6,610,29.9\nS144,2026-06-28T06,31.9,58,1009,2.9,530,30.2\nS144,2026-06-28T07,32.3,58,1008,3.29,642,30.5\nS144,2026-06-28T08,31.6,59,1007,4.05,438,30.9\nS144,2026-06-28T09,30.9,62,1006,4.12,408,28.9\nS144,2026-07-02T00,24.9,97,1009,0.57,38,25\nS144,2026-07-02T01,26.2,94,1010,0.74,118,25.2\nS144,2026-07-02T02,27.5,85,1010,1.24,298,26.8\nS144,2026-07-02T03,28,80,1010,2.11,457,26.5\nS144,2026-07-02T04,28.4,78,1010,2.52,547,27.4\nS144,2026-07-02T05,28.6,76,1010,3.07,687,27.6\nS144,2026-07-02T06,28.5,77,1009,2.74,749,28.6\nS144,2026-07-02T07,28.8,74,1009,2.69,528,28.5\nS144,2026-07-02T08,28.8,72,1008,2.27,545,30\nS144,2026-07-02T09,28.7,74,1008,1.88,401,27\nS144,2026-07-06T00,26.1,90,1011,0.64,42,25.3\nS144,2026-07-06T01,27.6,82,1012,0.5,194,26.7\nS144,2026-07-06T02,28.5,75,1012,2.39,288,30.5\nS144,2026-07-06T03,30,67,1012,2.31,560,30.6\nS144,2026-07-06T04,31.1,62,1011,2.43,738,29.5\nS144,2026-07-06T05,31.8,60,1010,2.48,779,31.8\nS144,2026-07-06T06,32.6,56,1010,2.29,726,29.6\nS144,2026-07-06T07,31.7,58,1009,3.2,560,29.1\nS144,2026-07-06T08,30.9,62,1009,2.91,603,26\nS144,2026-07-06T09,30.7,64,1009,1.38,415,26.9\nS144,2026-07-10T00,28,79,1011,2.62,44,26.2\nS144,2026-07-10T01,28.9,72,1012,3.11,220,27.5\nS144,2026-07-10T02,29.6,67,1012,2.12,381,29.7\nS144,2026-07-10T03,31,59,1012,2.78,580,28.8\nS144,2026-07-10T04,31.4,57,1011,3.16,707,30.6\nS144,2026-07-10T05,31.7,57,1010,3.03,803,29.3\nS144,2026-07-10T06,32.2,55,1010,3.56,838,31.1\nS144,2026-07-10T07,31.9,55,1009,3.59,762,29.4\nS144,2026-07-10T08,31.8,56,1008,3.42,660,29\nS144,2026-07-10T09,31.3,57,1008,3.34,495,27.9\nS144,2026-07-14T00,28,79,1010,3.59,40,26.7\nS144,2026-07-14T01,28.7,74,1010,4.23,202,28.1\nS144,2026-07-14T02,29.8,68,1010,4.35,412,29.3\nS144,2026-07-14T03,30.8,62,1011,4.19,589,29.3\nS144,2026-07-14T04,31.3,59,1010,4.39,662,30.7\nS144,2026-07-14T05,31.7,58,1010,4.11,733,30.9\nS144,2026-07-14T06,32.8,52,1009,4.52,798,31.2\nS144,2026-07-14T07,32.2,53,1009,4.44,744,31.4\nS144,2026-07-14T08,31.9,53,1008,4.08,587,28.9\nS144,2026-07-14T09,31.4,55,1008,4.03,428,28.7\nS144,2026-07-18T00,27.7,83,1010,1.86,42,26.6\nS144,2026-07-18T01,28.9,75,1011,2.03,206,28.3\nS144,2026-07-18T02,29.7,69,1011,2.64,377,30.2\nS144,2026-07-18T03,30.6,64,1011,2.41,534,30.8\nS144,2026-07-18T04,31.7,58,1011,2.59,711,31.4\nS144,2026-07-18T05,32.3,55,1010,2.57,822,31\nS144,2026-07-18T06,33.7,51,1009,2.94,848,31.2\nS144,2026-07-18T07,32.8,52,1008,3.02,745,31.3\nS144,2026-07-18T08,31.7,54,1008,3.54,627,30.3\nS144,2026-07-18T09,31.4,57,1008,2.36,390,25.7\nS144,2026-07-22T00,28,78,1011,2.29,42,26.8\nS144,2026-07-22T01,29.1,71,1012,2.02,202,27.3\nS144,2026-07-22T02,29.8,66,1013,2.21,431,28.8\nS144,2026-07-22T03,30.6,63,1012,1.9,560,29.3\nS144,2026-07-22T04,30.5,64,1012,2.33,608,25.4\nS144,2026-07-22T05,30.4,63,1012,2.61,697,25.5\nS144,2026-07-22T06,27.6,77,1012,3.75,536,24.9\nS144,2026-07-22T07,27,80,1011,3.65,497,25.3\nS144,2026-07-22T08,27.6,77,1010,2.6,438,26.9\nS144,2026-07-22T09,28,75,1010,2.23,429,26.6\nS144,2026-07-26T00,24.8,96,1009,1.01,37,25.8\nS144,2026-07-26T01,25.5,94,1010,1.95,134,24.8\nS144,2026-07-26T02,26.1,92,1010,1.25,214,26.3\nS144,2026-07-26T03,27.6,82,1010,2.3,444,27\nS144,2026-07-26T04,27.9,78,1010,3.1,597,26.1\nS144,2026-07-26T05,28.3,79,1009,2.58,654,25.8\nS144,2026-07-26T06,28.2,74,1009,3.03,500,26.5\nS144,2026-07-26T07,27.8,74,1008,3.83,427,26\nS144,2026-07-26T08,28.3,74,1008,3.1,519,28.1\nS144,2026-07-26T09,28.7,72,1007,2.51,362,28.4\nS145,2026-04-25T00,26,95,1008,1.27,70,26.3\nS145,2026-04-25T01,28.8,83,1009,0.76,282,29.2\nS145,2026-04-25T02,30.7,71,1009,1.91,516,30\nS145,2026-04-25T03,31.7,68,1009,2.31,711,30.9\nS145,2026-04-25T04,31.6,68,1009,2.82,800,31.7\nS145,2026-04-25T05,30.8,70,1008,1.46,717,32.7\nS145,2026-04-25T06,33,63,1007,2.18,935,32\nS145,2026-04-25T07,32.6,63,1006,2.64,797,30.8\nS145,2026-04-25T08,30.8,70,1005,2.96,616,28.4\nS145,2026-04-25T09,30.7,68,1006,2.36,490,27.8\nS145,2026-04-29T00,26.3,96,1008,1.04,58,26.1\nS145,2026-04-29T01,28.2,80,1009,2.12,266,29.1\nS145,2026-04-29T02,28.8,80,1010,1.35,343,29\nS145,2026-04-29T03,30.7,74,1009,1.66,610,31.6\nS145,2026-04-29T04,31.8,68,1008,2.06,748,31.5\nS145,2026-04-29T05,32.6,63,1008,2.25,908,31\nS145,2026-04-29T06,33,57,1007,2.09,819,32.4\nS145,2026-04-29T07,32.9,55,1006,1.82,835,30\nS145,2026-04-29T08,31.7,58,1005,1.43,622,28.6\nS145,2026-04-29T09,31.1,63,1005,0.81,379,27.7\nS145,2026-05-03T00,25.7,96,1007,0.97,44,25.5\nS145,2026-05-03T01,28,86,1008,1.14,247,29.2\nS145,2026-05-03T02,29.7,78,1009,0.89,461,30.2\nS145,2026-05-03T03,31.1,73,1009,0.57,636,32.1\nS145,2026-05-03T04,32,68,1009,0.59,715,29.5\nS145,2026-05-03T05,32.5,65,1008,0.56,797,30\nS145,2026-05-03T06,32.1,63,1007,0.21,633,28.1\nS145,2026-05-03T07,27,85,1007,2.82,508,24\nS145,2026-05-03T08,26.5,89,1006,0.47,207,23.8\nS145,2026-05-03T09,26.1,92,1006,1.35,160,24.3\nS145,2026-05-07T00,25.2,99,1007,0.85,53,25.2\nS145,2026-05-07T01,27.1,94,1008,0.78,179,27.9\nS145,2026-05-07T02,28.7,85,1008,1.39,354,29.7\nS145,2026-05-07T03,29.5,79,1008,1.68,469,30.1\nS145,2026-05-07T04,30.6,73,1007,1.89,724,30.9\nS145,2026-05-07T05,29.9,71,1007,2.32,749,31.1\nS145,2026-05-07T06,29.9,78,1006,0.75,577,29.1\nS145,2026-05-07T07,29.1,78,1005,2.17,577,31.2\nS145,2026-05-07T08,28.5,80,1004,1.57,334,28.5\nS145,2026-05-07T09,29,78,1004,1.64,311,28.4\nS145,2026-05-11T00,25.4,99,1008,0.69,63,25.6\nS145,2026-05-11T01,28.6,83,1009,0.27,256,29.5\nS145,2026-05-11T02,30.3,72,1009,0.36,450,30.2\nS145,2026-05-11T03,31.5,65,1009,1.38,677,29.4\nS145,2026-05-11T04,32.1,64,1008,1.3,799,28\nS145,2026-05-11T05,32.4,64,1008,1.56,869,27.8\nS145,2026-05-11T06,30.4,70,1007,0.5,635,31.2\nS145,2026-05-11T07,31,67,1006,1.56,619,30.2\nS145,2026-05-11T08,30.6,68,1005,1.12,520,28.9\nS145,2026-05-11T09,30.5,70,1004,0.41,392,27.9\nS145,2026-05-15T00,24.2,100,1008,0.9,37,26\nS145,2026-05-15T01,24.5,100,1008,0.79,68,25.6\nS145,2026-05-15T02,25,98,1009,0.4,111,24.8\nS145,2026-05-15T03,25,99,1010,1.98,210,24.6\nS145,2026-05-15T04,24.9,99,1009,1.08,156,24.7\nS145,2026-05-15T05,24.6,99,1008,0.67,59,25.3\nS145,2026-05-15T06,25.8,96,1007,2.44,160,25.6\nS145,2026-05-15T07,26.7,87,1006,2.72,355,27.4\nS145,2026-05-15T08,28.2,77,1005,2.21,533,26.6\nS145,2026-05-15T09,28.5,74,1005,2.44,463,26.3\nS145,2026-05-19T00,25.2,97,1008,0.3,60,25.3\nS145,2026-05-19T01,28.5,85,1008,0.32,232,29.4\nS145,2026-05-19T02,30,77,1008,0.59,410,29.8\nS145,2026-05-19T03,30.4,75,1008,0.81,397,30.3\nS145,2026-05-19T04,30.9,73,1008,0.76,404,32.8\nS145,2026-05-19T05,31.4,70,1007,0.74,481,31.5\nS145,2026-05-19T06,29.1,86,1006,2.06,735,32\nS145,2026-05-19T07,28.2,91,1006,1.26,546,31.4\nS145,2026-05-19T08,28.8,85,1005,1.11,466,29.8\nS145,2026-05-19T09,29.4,81,1004,0.54,391,29.7\nS145,2026-05-23T00,26,97,1010,0.92,57,25.9\nS145,2026-05-23T01,28.9,87,1011,0.87,213,29.8\nS145,2026-05-23T02,30.7,72,1011,1.25,461,28.8\nS145,2026-05-23T03,31.4,68,1011,1.48,566,30.6\nS145,2026-05-23T04,32.4,63,1010,1.45,739,29\nS145,2026-05-23T05,31.8,66,1010,1.73,825,29.6\nS145,2026-05-23T06,29,82,1009,2.09,536,26.3\nS145,2026-05-23T07,29,82,1009,1.46,537,26.1\nS145,2026-05-23T08,30.6,70,1008,0.94,631,26.6\nS145,2026-05-23T09,29.9,73,1008,1.06,401,27.1\nS145,2026-05-27T00,25.7,92,1011,1.32,58,25\nS145,2026-05-27T01,28.1,82,1011,0.92,247,28.5\nS145,2026-05-27T02,30.1,71,1011,0.67,450,29.4\nS145,2026-05-27T03,31.6,63,1011,1.42,604,31.6\nS145,2026-05-27T04,32.8,57,1010,1.47,773,32\nS145,2026-05-27T05,33.3,54,1010,2.13,828,31.2\nS145,2026-05-27T06,32.6,52,1009,2.75,734,31.5\nS145,2026-05-27T07,32.8,52,1008,2.62,711,30.2\nS145,2026-05-27T08,32.1,57,1008,2.58,570,29\nS145,2026-05-27T09,31.1,63,1008,2.05,382,28.6\nS145,2026-05-31T00,27.5,88,1009,2.06,63,26.2\nS145,2026-05-31T01,29.4,77,1009,1.38,242,28.9\nS145,2026-05-31T02,27.5,87,1010,1.81,436,30.6\nS145,2026-05-31T03,29.7,76,1010,1.33,551,30.7\nS145,2026-05-31T04,31.6,66,1009,1.76,718,31.1\nS145,2026-05-31T05,32.5,62,1009,2.26,832,31.8\nS145,2026-05-31T06,31.9,67,1008,2.05,831,32\nS145,2026-05-31T07,28.5,84,1008,1.8,593,27.6\nS145,2026-05-31T08,29.9,75,1007,1.7,581,26.9\nS145,2026-05-31T09,30.3,71,1007,1.76,386,26.7\nS145,2026-06-04T00,28.4,87,1008,2.1,60,27.1\nS145,2026-06-04T01,29.5,79,1009,2.69,220,29.7\nS145,2026-06-04T02,28.4,85,1010,3.19,379,30.6\nS145,2026-06-04T03,30.3,74,1009,3.44,494,30\nS145,2026-06-04T04,32,65,1008,3.59,754,29.1\nS145,2026-06-04T05,32.7,63,1008,3.61,823,32\nS145,2026-06-04T06,33,58,1007,3.87,828,32\nS145,2026-06-04T07,33.1,56,1006,3.82,715,32.5\nS145,2026-06-04T08,31.5,60,1006,2.95,631,29.2\nS145,2026-06-04T09,32.1,62,1006,1.8,409,28.1\nS145,2026-06-08T00,26.6,96,1010,1.68,46,26.6\nS145,2026-06-08T01,27.9,90,1011,1.83,141,28\nS145,2026-06-08T02,28.5,83,1011,2.3,268,29.6\nS145,2026-06-08T03,27.8,90,1011,2.52,289,30.3\nS145,2026-06-08T04,28.8,87,1010,1.71,461,31.4\nS145,2026-06-08T05,29.1,85,1009,2.1,673,31.4\nS145,2026-06-08T06,31,62,1009,3.02,646,31.7\nS145,2026-06-08T07,29,77,1008,2.3,623,30.9\nS145,2026-06-08T08,28.5,83,1008,1.73,447,28.5\nS145,2026-06-08T09,28.4,84,1008,1.8,337,25.3\nS145,2026-06-12T00,23.8,100,1013,1.19,36,25.6\nS145,2026-06-12T01,24.9,98,1013,0.81,160,27.9\nS145,2026-06-12T02,24.7,97,1015,2.61,205,28.8\nS145,2026-06-12T03,25,96,1014,2.08,273,26.4\nS145,2026-06-12T04,26.2,93,1014,1.77,440,22.6\nS145,2026-06-12T05,28.1,80,1013,2.35,547,22.4\nS145,2026-06-12T06,26.1,93,1013,1.05,787,25.6\nS145,2026-06-12T07,26.6,89,1012,1.27,196,25.2\nS145,2026-06-12T08,27.7,76,1010,1.25,280,24.7\nS145,2026-06-12T09,27.8,74,1010,1.85,161,24.4\nS145,2026-06-16T00,24.8,98,1011,1.14,37,25.6\nS145,2026-06-16T01,25.7,99,1011,0.29,149,26.7\nS145,2026-06-16T02,27.5,90,1011,1.25,354,29.5\nS145,2026-06-16T03,29.6,74,1011,1.94,534,29.2\nS145,2026-06-16T04,30.6,67,1011,2.31,611,30.8\nS145,2026-06-16T05,31.1,64,1010,2.62,718,30.3\nS145,2026-06-16T06,31.3,59,1010,2.89,760,29.8\nS145,2026-06-16T07,31.1,61,1009,3,530,29.6\nS145,2026-06-16T08,30,67,1008,3.32,324,28.4\nS145,2026-06-16T09,29.9,67,1008,2.87,394,27.6\nS145,2026-06-20T00,25,96,1011,1.75,43,25.1\nS145,2026-06-20T01,26,91,1011,0.27,149,28.4\nS145,2026-06-20T02,27.7,85,1011,1.55,308,30.4\nS145,2026-06-20T03,26,90,1012,1.71,425,24.9\nS145,2026-06-20T04,27.2,87,1011,1.38,393,28\nS145,2026-06-20T05,28.8,79,1010,1.55,540,29.9\nS145,2026-06-20T06,30.5,65,1009,2.17,692,31.3\nS145,2026-06-20T07,30.7,65,1008,1.94,712,29.6\nS145,2026-06-20T08,30.2,69,1008,1.77,611,27.6\nS145,2026-06-20T09,30,69,1007,1.85,433,27\nS145,2026-06-24T00,24.2,100,1010,0.43,44,23.6\nS145,2026-06-24T01,24.8,100,1010,1.15,63,26.1\nS145,2026-06-24T02,26.3,94,1010,0.35,210,26\nS145,2026-06-24T03,28.8,80,1010,0.78,476,31\nS145,2026-06-24T04,30.4,70,1009,1.79,667,28.3\nS145,2026-06-24T05,26.9,88,1009,2.71,756,30.7\nS145,2026-06-24T06,29.9,76,1008,2.21,628,27\nS145,2026-06-24T07,26,91,1008,2.64,553,26\nS145,2026-06-24T08,27,93,1008,0.95,308,26.7\nS145,2026-06-24T09,27.4,88,1007,1.25,369,27.9\nS145,2026-06-28T00,25.6,96,1008,1.15,47,25.7\nS145,2026-06-28T01,28.4,84,1009,0.94,200,27\nS145,2026-06-28T02,30.3,70,1009,1.95,423,29.1\nS145,2026-06-28T03,31,66,1010,2.41,568,30.8\nS145,2026-06-28T04,31.4,64,1009,2.14,580,31\nS145,2026-06-28T05,31.9,63,1008,2.49,648,30.9\nS145,2026-06-28T06,31.4,64,1008,2.69,491,30.4\nS145,2026-06-28T07,32.1,60,1007,2.97,686,30.2\nS145,2026-06-28T08,31.5,61,1006,3.2,427,29.1\nS145,2026-06-28T09,30.9,63,1005,3.15,421,28.2\nS145,2026-07-02T00,23.8,100,1009,0.76,40,24.3\nS145,2026-07-02T01,24.9,98,1010,0.61,102,25.2\nS145,2026-07-02T02,26.9,90,1010,0.52,275,28.8\nS145,2026-07-02T03,28.4,80,1010,1.52,432,28.5\nS145,2026-07-02T04,29.4,75,1009,1.68,580,27.8\nS145,2026-07-02T05,30,72,1009,2.19,698,27.6\nS145,2026-07-02T06,28.8,78,1008,2.01,786,28.3\nS145,2026-07-02T07,29.4,72,1008,2.32,457,28.2\nS145,2026-07-02T08,29.5,68,1007,2.12,444,28.5\nS145,2026-07-02T09,29.3,69,1007,1.8,347,27.8\nS145,2026-07-06T00,24.5,99,1010,0.47,39,24.4\nS145,2026-07-06T01,26.2,97,1011,0.41,178,27.1\nS145,2026-07-06T02,27.5,86,1011,1.74,268,29.9\nS145,2026-07-06T03,29,78,1011,2.13,512,30.4\nS145,2026-07-06T04,30.8,68,1010,2.41,735,29.4\nS145,2026-07-06T05,31.5,64,1010,2.45,793,29.8\nS145,2026-07-06T06,30.3,71,1009,2.06,693,30.8\nS145,2026-07-06T07,31.7,65,1009,0.98,510,30.5\nS145,2026-07-06T08,29.6,78,1008,2.1,626,28.4\nS145,2026-07-06T09,28.2,88,1008,0.67,403,26.1\nS145,2026-07-10T00,26.5,90,1010,1.4,43,25.1\nS145,2026-07-10T01,27.5,84,1011,1.59,218,28.4\nS145,2026-07-10T02,27.8,85,1012,1.39,401,29.7\nS145,2026-07-10T03,30.5,67,1011,2.06,591,29.9\nS145,2026-07-10T04,31.3,61,1010,2.76,700,31.4\nS145,2026-07-10T05,31.5,61,1009,2.7,803,30.3\nS145,2026-07-10T06,31.9,60,1009,2.94,829,29\nS145,2026-07-10T07,31.6,60,1008,2.73,764,29.6\nS145,2026-07-10T08,31.4,60,1008,2.71,661,29.7\nS145,2026-07-10T09,30.9,61,1007,2.65,492,28\nS145,2026-07-14T00,26.7,88,1009,2.09,38,26.4\nS145,2026-07-14T01,28,82,1010,2.94,196,27.8\nS145,2026-07-14T02,29.2,73,1010,3.62,422,28.4\nS145,2026-07-14T03,30.4,67,1010,3.68,598,28.8\nS145,2026-07-14T04,30.9,64,1010,3.78,641,29.7\nS145,2026-07-14T05,31.4,62,1009,3.64,752,30.9\nS145,2026-07-14T06,32.3,56,1008,3.89,748,31\nS145,2026-07-14T07,32,56,1008,3.82,709,29.1\nS145,2026-07-14T08,31.4,57,1008,3.34,507,28.5\nS145,2026-07-14T09,30.9,59,1007,3.26,406,27.7\nS145,2026-07-18T00,26.1,95,1010,1.31,41,25.8\nS145,2026-07-18T01,28.5,83,1011,1.1,207,27.9\nS145,2026-07-18T02,29.7,73,1011,2.2,400,29.1\nS145,2026-07-18T03,30.5,67,1011,2.31,543,30.8\nS145,2026-07-18T04,31.4,62,1010,2.37,687,29.3\nS145,2026-07-18T05,31.6,62,1009,2.23,820,30.9\nS145,2026-07-18T06,32.6,56,1009,2.57,854,30.7\nS145,2026-07-18T07,32.3,57,1007,2.44,745,30.6\nS145,2026-07-18T08,31.2,60,1007,2.65,594,29.1\nS145,2026-07-18T09,30,72,1007,0.88,333,25.9\nS145,2026-07-22T00,26.6,89,1010,1.25,43,25.7\nS145,2026-07-22T01,28.3,81,1011,1.14,202,29\nS145,2026-07-22T02,28,82,1012,2.47,432,29.4\nS145,2026-07-22T03,29,78,1012,1.25,553,28.1\nS145,2026-07-22T04,29.8,74,1011,1.02,487,24.2\nS145,2026-07-22T05,28.8,81,1011,1.47,661,24.1\nS145,2026-07-22T06,26.9,88,1011,2.53,569,24.7\nS145,2026-07-22T07,26.5,85,1010,3.34,471,25.6\nS145,2026-07-22T08,27.1,83,1009,2.1,421,27.3\nS145,2026-07-22T09,28,74,1009,1.78,427,26.6\nS145,2026-07-26T00,24.1,99,1008,1.87,38,25.6\nS145,2026-07-26T01,25.1,97,1009,2.51,124,24.4\nS145,2026-07-26T02,25.7,95,1009,0.76,233,26.1\nS145,2026-07-26T03,26.8,92,1009,1.96,325,27.3\nS145,2026-07-26T04,27.2,86,1009,3.06,610,26.4\nS145,2026-07-26T05,27.1,89,1009,2.14,585,25\nS145,2026-07-26T06,27.4,85,1008,3.58,467,27.4\nS145,2026-07-26T07,27.1,81,1007,3.35,357,25.8\nS145,2026-07-26T08,28.7,72,1007,2.9,597,27.4\nS145,2026-07-26T09,28.3,75,1007,1.95,315,27\nS146,2026-04-25T00,26.1,93,1007,1.83,67,27.1\nS146,2026-04-25T01,28.5,84,1007,1.35,277,29.4\nS146,2026-04-25T02,30.1,74,1008,2.2,505,29.8\nS146,2026-04-25T03,31.3,69,1008,2.37,711,29.5\nS146,2026-04-25T04,32.2,67,1007,2.28,800,30.9\nS146,2026-04-25T05,28.2,84,1007,2.44,767,31.3\nS146,2026-04-25T06,32,67,1006,2.26,704,31.7\nS146,2026-04-25T07,33,63,1004,2.4,846,31.5\nS146,2026-04-25T08,29.7,78,1004,3.27,615,29.7\nS146,2026-04-25T09,30.7,71,1005,1.46,440,27.7\nS146,2026-04-29T00,26.5,92,1006,1.43,63,26.6\nS146,2026-04-29T01,29,83,1007,1.48,272,28.6\nS146,2026-04-29T02,28.1,84,1008,2.21,404,29.9\nS146,2026-04-29T03,29.9,77,1008,2.18,581,30.3\nS146,2026-04-29T04,31.2,71,1007,2.11,747,30.8\nS146,2026-04-29T05,32.2,66,1006,1.92,860,31.7\nS146,2026-04-29T06,32.8,60,1006,1.78,837,30.9\nS146,2026-04-29T07,32.8,59,1004,1.55,846,30\nS146,2026-04-29T08,31.1,63,1004,2.44,614,29.8\nS146,2026-04-29T09,30,70,1004,1.26,318,25.7\nS146,2026-05-03T00,26,94,1006,0.69,48,26.6\nS146,2026-05-03T01,28,89,1007,1.59,265,29.7\nS146,2026-05-03T02,29,82,1008,1.21,472,29.5\nS146,2026-05-03T03,30.1,78,1008,0.92,607,31\nS146,2026-05-03T04,30.9,74,1008,1,717,31.1\nS146,2026-05-03T05,31.4,71,1007,0.93,782,31.7\nS146,2026-05-03T06,31.7,65,1006,0.98,690,30.5\nS146,2026-05-03T07,28.9,80,1005,4.15,572,25.2\nS146,2026-05-03T08,25.3,95,1005,2.34,181,23.7\nS146,2026-05-03T09,24.7,98,1004,2.28,73,24.2\nS146,2026-05-07T00,25.5,94,1006,1.17,57,25.5\nS146,2026-05-07T01,27.1,90,1006,1.12,210,28.1\nS146,2026-05-07T02,28.6,84,1007,1.41,378,29.4\nS146,2026-05-07T03,29.4,80,1006,2.12,496,30.2\nS146,2026-05-07T04,29.5,77,1006,2.5,618,31.2\nS146,2026-05-07T05,29.7,76,1006,2.71,690,30.2\nS146,2026-05-07T06,29.3,79,1005,0.4,671,30.3\nS146,2026-05-07T07,29.6,78,1004,2.24,556,29.6\nS146,2026-05-07T08,28.3,80,1003,2.66,437,30.1\nS146,2026-05-07T09,28.3,81,1002,1.66,219,28\nS146,2026-05-11T00,26.2,91,1006,0.93,64,26.8\nS146,2026-05-11T01,28.7,81,1008,0.5,256,29.5\nS146,2026-05-11T02,30.1,72,1008,0.8,460,29.5\nS146,2026-05-11T03,30.3,73,1008,2.04,652,28.7\nS146,2026-05-11T04,30.7,73,1008,1.59,737,27.2\nS146,2026-05-11T05,31.4,70,1007,1.66,875,28.7\nS146,2026-05-11T06,30.4,70,1006,1.81,746,29.1\nS146,2026-05-11T07,29.2,78,1005,1.43,561,28.9\nS146,2026-05-11T08,29.5,75,1004,1.14,431,29.1\nS146,2026-05-11T09,30.1,70,1003,0.96,413,28.2\nS146,2026-05-15T00,24.5,97,1006,0.32,23,25.7\nS146,2026-05-15T01,24.5,97,1007,0.32,56,25.3\nS146,2026-05-15T02,25,97,1008,0.28,89,25\nS146,2026-05-15T03,24.4,100,1008,1.91,175,24.9\nS146,2026-05-15T04,24.6,97,1008,0.39,134,25.2\nS146,2026-05-15T05,24.6,98,1006,1.1,47,25.2\nS146,2026-05-15T06,25.9,97,1006,3.55,126,25.2\nS146,2026-05-15T07,25.9,92,1004,3.27,215,27.1\nS146,2026-05-15T08,27.1,82,1004,2.85,389,26.4\nS146,2026-05-15T09,27.8,77,1004,2.82,478,26.6\nS146,2026-05-19T00,25.8,96,1006,0.41,55,26.7\nS146,2026-05-19T01,28.3,84,1007,0.35,233,29.6\nS146,2026-05-19T02,29.7,79,1007,0.49,389,29.6\nS146,2026-05-19T03,30.2,76,1007,0.72,366,30.4\nS146,2026-05-19T04,30.8,72,1006,0.56,403,32.3\nS146,2026-05-19T05,31.4,69,1006,0.82,503,31.9\nS146,2026-05-19T06,31.1,75,1005,2.69,760,31.3\nS146,2026-05-19T07,27.8,94,1004,1.39,584,31.3\nS146,2026-05-19T08,27.3,92,1004,1.3,427,30.9\nS146,2026-05-19T09,27.9,89,1003,0.71,354,29.8\nS146,2026-05-23T00,26.4,92,1009,1.34,62,26.5\nS146,2026-05-23T01,29,84,1010,1.06,231,29.4\nS146,2026-05-23T02,30.6,73,1010,1.14,465,29.6\nS146,2026-05-23T03,31.4,67,1010,1.62,577,28.4\nS146,2026-05-23T04,32.3,61,1009,0.68,752,30.3\nS146,2026-05-23T05,32.7,56,1008,1.3,841,30.9\nS146,2026-05-23T06,29.6,78,1008,3.1,624,28.7\nS146,2026-05-23T07,28.3,85,1008,2.8,576,23.9\nS146,2026-05-23T08,29.6,76,1007,1.25,627,26.2\nS146,2026-05-23T09,30,71,1006,0.96,399,26.6\nS146,2026-05-27T00,26.4,88,1009,1.64,61,24.1\nS146,2026-05-27T01,28.2,79,1009,1.26,237,27.1\nS146,2026-05-27T02,29.9,71,1010,1.1,437,27.7\nS146,2026-05-27T03,31.3,63,1010,1.27,578,29.5\nS146,2026-05-27T04,32.2,58,1009,1.54,662,31.1\nS146,2026-05-27T05,32.6,56,1009,2.31,698,30.2\nS146,2026-05-27T06,32.2,52,1008,3.82,675,30.2\nS146,2026-05-27T07,32.6,55,1007,3.18,724,30.2\nS146,2026-05-27T08,32.1,56,1007,2.68,576,29.4\nS146,2026-05-27T09,31.5,58,1006,2.56,419,29.4\nS146,2026-05-31T00,27.5,89,1007,1.82,59,26.7\nS146,2026-05-31T01,27.7,89,1008,0.87,234,29.2\nS146,2026-05-31T02,27.6,89,1008,1.48,369,28.8\nS146,2026-05-31T03,29.8,75,1009,1.2,569,30.8\nS146,2026-05-31T04,31.4,66,1008,1.8,723,30.7\nS146,2026-05-31T05,32,65,1007,2.41,825,29.9\nS146,2026-05-31T06,31.4,66,1006,2.91,845,29.8\nS146,2026-05-31T07,31.6,65,1006,0.49,631,27.8\nS146,2026-05-31T08,30.3,74,1006,1.8,564,27.2\nS146,2026-05-31T09,29.8,72,1006,2.51,365,27\nS146,2026-06-04T00,28.7,84,1007,2.28,58,28.6\nS146,2026-06-04T01,29.2,78,1008,3.27,227,28.2\nS146,2026-06-04T02,29.7,74,1008,4.09,322,30\nS146,2026-06-04T03,31,67,1008,4.27,515,29.8\nS146,2026-06-04T04,32.1,63,1007,4.29,730,28.5\nS146,2026-06-04T05,32.6,61,1007,4.34,833,30.6\nS146,2026-06-04T06,33,57,1006,4.56,788,31.2\nS146,2026-06-04T07,33.1,55,1005,4.36,749,30.6\nS146,2026-06-04T08,32.8,55,1005,3.15,544,29.5\nS146,2026-06-04T09,31.8,60,1005,2.47,376,28.2\nS146,2026-06-08T00,26.6,94,1009,2.41,46,26.3\nS146,2026-06-08T01,27.6,88,1010,2.15,161,28.2\nS146,2026-06-08T02,29,81,1010,2.56,351,29.1\nS146,2026-06-08T03,28.6,83,1010,2.7,341,29.5\nS146,2026-06-08T04,28.9,81,1009,2.39,420,30.3\nS146,2026-06-08T05,30.6,73,1008,2.93,702,29.1\nS146,2026-06-08T06,30.9,62,1008,3.25,703,30.9\nS146,2026-06-08T07,30.8,64,1007,2.82,655,29.3\nS146,2026-06-08T08,29.4,71,1007,2.94,475,28.2\nS146,2026-06-08T09,28.8,76,1007,2.57,315,26.4\nS146,2026-06-12T00,24.1,98,1011,1.66,44,25.4\nS146,2026-06-12T01,24.9,97,1012,1.05,170,27.3\nS146,2026-06-12T02,24.9,98,1013,3,194,29.6\nS146,2026-06-12T03,25.3,96,1013,2.72,279,23.9\nS146,2026-06-12T04,26.5,90,1012,2.57,463,23.4\nS146,2026-06-12T05,28.3,78,1012,3.22,561,23.2\nS146,2026-06-12T06,25.6,95,1011,2.04,776,24.7\nS146,2026-06-12T07,26.1,92,1010,2.26,164,25.7\nS146,2026-06-12T08,27.2,76,1009,2.18,237,25.9\nS146,2026-06-12T09,27.3,75,1008,2.33,134,25.6\nS146,2026-06-16T00,24,96,1010,1.63,38,25.7\nS146,2026-06-16T01,25.4,96,1010,0.81,116,26.5\nS146,2026-06-16T02,27.1,90,1010,1.52,360,28.1\nS146,2026-06-16T03,29.2,76,1010,2.03,541,29.6\nS146,2026-06-16T04,30.5,67,1009,2.72,648,31\nS146,2026-06-16T05,30.9,64,1009,3.3,687,29.1\nS146,2026-06-16T06,30.4,63,1009,3.36,761,30\nS146,2026-06-16T07,30,67,1008,3.32,452,29.3\nS146,2026-06-16T08,29.3,70,1007,3.7,248,29.2\nS146,2026-06-16T09,29.5,69,1006,3.56,360,30.1\nS146,2026-06-20T00,24.4,97,1009,0.39,41,25.5\nS146,2026-06-20T01,25.6,97,1010,0.85,155,26.1\nS146,2026-06-20T02,25.7,90,1010,2.92,328,28.9\nS146,2026-06-20T03,25.3,95,1010,1.33,297,29\nS146,2026-06-20T04,26.8,88,1010,2,416,29\nS146,2026-06-20T05,28.1,81,1009,1.63,510,25.9\nS146,2026-06-20T06,30,62,1008,2.7,676,30.2\nS146,2026-06-20T07,29.8,70,1007,2.58,720,28\nS146,2026-06-20T08,29.9,69,1006,2.03,610,28.4\nS146,2026-06-20T09,29.6,70,1006,1.71,428,29\nS146,2026-06-24T00,24.7,96,1008,0.43,45,22.9\nS146,2026-06-24T01,25.4,97,1009,0.78,89,24\nS146,2026-06-24T02,26.5,93,1009,0.76,218,28.1\nS146,2026-06-24T03,28.8,81,1009,0.32,457,29.1\nS146,2026-06-24T04,29.6,75,1008,1.56,607,29\nS146,2026-06-24T05,27.2,89,1008,2.99,704,27.5\nS146,2026-06-24T06,27.4,88,1007,2.9,560,27.6\nS146,2026-06-24T07,26.5,93,1007,1.66,548,25.3\nS146,2026-06-24T08,26.9,93,1006,1.06,315,26.1\nS146,2026-06-24T09,26.4,90,1006,1.97,320,26.6\nS146,2026-06-28T00,26,93,1007,1.1,46,25\nS146,2026-06-28T01,28.5,83,1008,1.12,205,28\nS146,2026-06-28T02,30,71,1008,2.28,408,28.2\nS146,2026-06-28T03,30.9,68,1008,2.47,574,29.4\nS146,2026-06-28T04,31.3,66,1008,2.49,644,30.4\nS146,2026-06-28T05,31.7,64,1007,2.91,714,30.2\nS146,2026-06-28T06,31.2,63,1007,3.12,545,29.6\nS146,2026-06-28T07,31.7,60,1006,3.24,649,30.9\nS146,2026-06-28T08,31.5,59,1005,3.63,513,30.8\nS146,2026-06-28T09,30.5,65,1004,3.97,399,29.9\nS146,2026-07-02T00,24.2,99,1007,0.76,34,24\nS146,2026-07-02T01,25.2,98,1008,0.82,101,25.8\nS146,2026-07-02T02,26.7,91,1008,0.61,270,27.4\nS146,2026-07-02T03,28.2,82,1009,1.3,395,27.2\nS146,2026-07-02T04,29.2,74,1008,1.88,543,28.1\nS146,2026-07-02T05,29.9,70,1008,2.46,653,28\nS146,2026-07-02T06,28.5,78,1007,2.3,770,29.1\nS146,2026-07-02T07,28.9,75,1007,2.45,480,29.7\nS146,2026-07-02T08,29,70,1006,2.55,377,28.9\nS146,2026-07-02T09,29,68,1006,2.06,321,29\nS146,2026-07-06T00,24.8,97,1009,0.79,38,24.2\nS146,2026-07-06T01,27,90,1010,0.51,187,26.3\nS146,2026-07-06T02,28.5,79,1010,1.24,326,27.6\nS146,2026-07-06T03,29.4,73,1010,2.72,520,30.9\nS146,2026-07-06T04,30.6,67,1009,2.74,670,30\nS146,2026-07-06T05,31,64,1008,3.15,750,30.4\nS146,2026-07-06T06,30.9,64,1008,3.09,722,30.5\nS146,2026-07-06T07,30.2,70,1007,1.57,612,30.5\nS146,2026-07-06T08,30.7,67,1007,2.35,614,29.1\nS146,2026-07-06T09,27.1,94,1007,2.5,418,27.7\nS146,2026-07-10T00,26.2,90,1009,1.77,41,25.2\nS146,2026-07-10T01,26.9,82,1010,2.14,188,28.3\nS146,2026-07-10T02,28.2,80,1010,1.21,399,27.1\nS146,2026-07-10T03,30.2,70,1010,2.21,609,29.8\nS146,2026-07-10T04,30.9,64,1009,2.97,686,29.3\nS146,2026-07-10T05,31.3,62,1008,2.95,783,28.8\nS146,2026-07-10T06,31.7,58,1008,3,805,28.7\nS146,2026-07-10T07,31.6,59,1007,3.19,763,30.5\nS146,2026-07-10T08,31.2,60,1006,3.37,659,29.4\nS146,2026-07-10T09,30.6,63,1006,3.45,493,27.8\nS146,2026-07-14T00,27.1,84,1008,2.64,37,26.4\nS146,2026-07-14T01,28.3,76,1008,3.6,189,27.4\nS146,2026-07-14T02,29.3,71,1009,4.1,403,27.4\nS146,2026-07-14T03,30.2,66,1009,4.38,591,29.8\nS146,2026-07-14T04,30.6,64,1008,4.57,656,29\nS146,2026-07-14T05,31,63,1008,4.48,771,29.7\nS146,2026-07-14T06,32.1,56,1007,4.35,759,29.9\nS146,2026-07-14T07,31.7,56,1007,4.52,714,28.2\nS146,2026-07-14T08,30.9,58,1006,4.23,493,28.3\nS146,2026-07-14T09,30.5,61,1006,4.12,389,27.7\nS146,2026-07-18T00,25.8,96,1008,1.41,40,25.6\nS146,2026-07-18T01,27.8,90,1009,0.98,188,28.8\nS146,2026-07-18T02,29.3,77,1009,2.39,402,29\nS146,2026-07-18T03,30.3,69,1009,2.77,565,30\nS146,2026-07-18T04,30.9,65,1009,2.94,652,30.4\nS146,2026-07-18T05,31.4,62,1008,2.8,785,32.4\nS146,2026-07-18T06,32.3,56,1008,3.34,832,31\nS146,2026-07-18T07,31,62,1006,3.33,658,31.3\nS146,2026-07-18T08,30.7,62,1006,3.2,563,30.3\nS146,2026-07-18T09,28.8,78,1006,1.39,352,28.7\nS146,2026-07-22T00,26.8,84,1009,2.17,40,26.6\nS146,2026-07-22T01,28.5,75,1010,1.81,202,29.5\nS146,2026-07-22T02,29.4,71,1011,1.7,438,29.6\nS146,2026-07-22T03,26.4,91,1010,0.57,396,25.2\nS146,2026-07-22T04,27.6,86,1010,1.24,473,23.3\nS146,2026-07-22T05,29.3,77,1010,1,673,24.2\nS146,2026-07-22T06,27.1,84,1010,3.12,603,24.6\nS146,2026-07-22T07,26.8,81,1009,4.09,455,25.9\nS146,2026-07-22T08,27.6,78,1008,2.71,426,27.7\nS146,2026-07-22T09,28.1,73,1008,1.91,428,28.3\nS146,2026-07-26T00,24.2,99,1007,2.17,37,24.9\nS146,2026-07-26T01,24.4,97,1008,2.3,101,25.4\nS146,2026-07-26T02,25,96,1008,0.74,183,26.1\nS146,2026-07-26T03,26.1,95,1008,1.43,350,26.8\nS146,2026-07-26T04,27.9,82,1008,2.76,612,24.9\nS146,2026-07-26T05,27.7,81,1007,3.53,609,26.3\nS146,2026-07-26T06,29.6,66,1007,4.55,472,28\nS146,2026-07-26T08,29,69,1006,3.39,509,27.1\nS146,2026-07-26T09,28.5,70,1005,3.02,296,28\nS147,2026-04-25T00,27.7,88,1009,2.17,70,26.7\nS147,2026-04-25T01,29.3,79,1010,1.77,285,27.9\nS147,2026-04-25T02,30.6,70,1010,2.41,514,30.6\nS147,2026-04-25T03,31.1,68,1010,2.87,692,29.7\nS147,2026-04-25T04,31.2,67,1010,3.19,772,31.2\nS147,2026-04-25T05,31.3,65,1009,2.83,775,33.1\nS147,2026-04-25T06,33,58,1008,3.25,923,32.8\nS147,2026-04-25T07,32.9,56,1007,3.29,787,33\nS147,2026-04-25T08,32,60,1006,3.96,664,32.4\nS147,2026-04-25T09,30.1,65,1007,3.49,473,29.9\nS147,2026-04-29T00,27.8,89,1009,1.55,59,26.9\nS147,2026-04-29T01,28.5,76,1010,2.77,271,28.1\nS147,2026-04-29T02,28.5,81,1010,2.47,396,30.6\nS147,2026-04-29T03,29.8,77,1010,2.22,625,32.6\nS147,2026-04-29T04,30.7,73,1010,2.98,795,32.2\nS147,2026-04-29T05,31.2,68,1009,3.15,923,32.7\nS147,2026-04-29T06,31.8,62,1008,3.13,893,32.7\nS147,2026-04-29T07,31.9,60,1007,2.98,826,32.8\nS147,2026-04-29T08,31.5,63,1006,3.07,664,32.4\nS147,2026-04-29T09,31,65,1006,2.5,435,29.4\nS147,2026-05-03T00,27.4,81,1008,1.1,49,26.4\nS147,2026-05-03T01,29,76,1009,1.56,247,27.5\nS147,2026-05-03T02,30.2,70,1010,1.61,424,31.9\nS147,2026-05-03T03,31.2,66,1010,1.38,592,31.6\nS147,2026-05-03T04,32.1,63,1010,1.27,734,32\nS147,2026-05-03T05,32.1,63,1009,1.49,830,29.4\nS147,2026-05-03T06,31.5,63,1008,1.82,710,28.1\nS147,2026-05-03T07,27.7,84,1008,1.35,534,27.1\nS147,2026-05-03T08,27.7,83,1007,1.52,318,25.1\nS147,2026-05-03T09,27.6,83,1006,1.27,228,25.5\nS147,2026-05-07T00,26.7,93,1008,0.64,50,26.3\nS147,2026-05-07T01,27.7,89,1009,1.45,190,27.9\nS147,2026-05-07T02,28.3,84,1009,1.44,352,29.2\nS147,2026-05-07T03,29,80,1009,1.55,537,30.5\nS147,2026-05-07T04,29.4,77,1008,2.81,774,31.2\nS147,2026-05-07T05,28.6,81,1008,2.52,745,31.3\nS147,2026-05-07T06,29.9,73,1007,1.94,722,31.2\nS147,2026-05-07T07,28,85,1006,1.52,598,32.2\nS147,2026-05-07T08,28.4,83,1005,0.92,385,31\nS147,2026-05-07T09,28.9,79,1004,1.42,375,29\nS147,2026-05-11T00,26.7,93,1009,0.68,63,26.8\nS147,2026-05-11T01,28.6,85,1010,0.4,247,28\nS147,2026-05-11T02,29.8,77,1010,0,453,31\nS147,2026-05-11T03,30.6,71,1010,1.39,677,30.9\nS147,2026-05-11T04,30.9,69,1010,1.76,769,32.1\nS147,2026-05-11T05,31,68,1009,2.38,849,28.5\nS147,2026-05-11T06,30.3,71,1008,1.27,763,32.4\nS147,2026-05-11T07,30.6,69,1007,2.58,706,32.1\nS147,2026-05-11T08,30.1,73,1006,2.21,596,30.5\nS147,2026-05-11T09,29.9,75,1005,1.94,448,29.3\nS147,2026-05-15T00,24.9,98,1008,1.9,43,25.9\nS147,2026-05-15T01,24.8,99,1009,2.55,50,25.6\nS147,2026-05-15T02,25.4,96,1010,1.42,86,24.1\nS147,2026-05-15T03,25.4,95,1010,2.14,161,23.9\nS147,2026-05-15T04,25.4,94,1010,1.2,110,24.7\nS147,2026-05-15T05,25.5,96,1009,1.03,59,25.1\nS147,2026-05-15T06,26.3,91,1008,3.89,224,24.9\nS147,2026-05-15T07,27.5,81,1006,3.92,437,27.5\nS147,2026-05-15T08,28.3,75,1006,3.01,514,26.1\nS147,2026-05-15T09,28.4,74,1006,3.1,444,26.1\nS147,2026-05-19T00,27.6,87,1009,0.98,67,25.8\nS147,2026-05-19T01,29.2,81,1009,0.79,250,27.4\nS147,2026-05-19T02,29.9,78,1009,0.96,392,29.5\nS147,2026-05-19T03,30,78,1009,1.1,378,30.6\nS147,2026-05-19T04,30.2,78,1008,1.05,400,31\nS147,2026-05-19T05,30.5,76,1008,0.93,520,31.7\nS147,2026-05-19T06,31,77,1007,1.55,757,31.3\nS147,2026-05-19T07,29.8,85,1006,0.67,661,31.6\nS147,2026-05-19T08,29.5,85,1006,0.72,522,30.2\nS147,2026-05-19T09,29.7,83,1005,1.01,442,29.5\nS147,2026-05-23T00,28.1,87,1011,1.18,63,27.2\nS147,2026-05-23T01,29.7,77,1012,1.63,234,28.1\nS147,2026-05-23T02,30.7,70,1012,1.65,472,30.1\nS147,2026-05-23T03,31,67,1012,1.75,599,31.7\nS147,2026-05-23T04,31.1,67,1011,1.83,755,32.4\nS147,2026-05-23T05,31.3,64,1010,2.02,819,32.1\nS147,2026-05-23T06,30.7,64,1010,2.75,681,30.8\nS147,2026-05-23T07,30,73,1009,2.66,591,26.4\nS147,2026-05-23T08,30.9,66,1009,1.37,569,26.9\nS147,2026-05-23T09,30.6,68,1008,0.83,386,27.1\nS147,2026-05-27T00,27.1,81,1012,1.71,55,25.2\nS147,2026-05-27T01,28.8,73,1012,1.57,249,27.2\nS147,2026-05-27T02,30.6,65,1012,0.87,462,28.9\nS147,2026-05-27T03,31.5,61,1012,1.98,632,30.2\nS147,2026-05-27T04,32.4,57,1012,1.68,788,31\nS147,2026-05-27T05,33.2,53,1011,2.42,837,31.8\nS147,2026-05-27T06,33.4,54,1010,4.37,789,32.3\nS147,2026-05-27T07,33.3,52,1009,4.14,753,30.9\nS147,2026-05-27T08,32.4,55,1009,3.53,610,31.1\nS147,2026-05-27T09,31.6,60,1008,2.8,407,29.3\nS147,2026-05-31T00,28.4,80,1010,2.77,62,27.2\nS147,2026-05-31T01,29.6,73,1010,1.96,243,28.2\nS147,2026-05-31T02,28.8,76,1011,1.79,441,30.8\nS147,2026-05-31T03,30.3,69,1011,0.35,554,31.8\nS147,2026-05-31T04,31.7,64,1010,1.22,734,32.6\nS147,2026-05-31T05,32.4,61,1010,2.06,843,31.9\nS147,2026-05-31T06,31.8,63,1009,2.55,826,32.7\nS147,2026-05-31T07,30.8,67,1008,2.1,623,28.1\nS147,2026-05-31T08,30.6,68,1008,2.54,588,27.8\nS147,2026-05-31T09,30.6,67,1008,2.23,427,27.3\nS147,2026-06-04T00,29.2,77,1009,3.02,61,28\nS147,2026-06-04T01,29.8,75,1010,3.27,200,28.3\nS147,2026-06-04T02,30.3,69,1010,3.64,374,30.5\nS147,2026-06-04T03,31.2,66,1010,3.76,504,31.4\nS147,2026-06-04T04,32.3,63,1009,4.27,743,31.5\nS147,2026-06-04T05,33,59,1009,4.13,831,31\nS147,2026-06-04T06,33.5,54,1008,4.51,831,32.6\nS147,2026-06-04T07,33.5,54,1007,4.97,716,32.4\nS147,2026-06-04T08,33.3,54,1007,3.67,634,31.2\nS147,2026-06-04T09,32.9,55,1007,1.95,412,30.4\nS147,2026-06-08T00,28.2,82,1011,2.26,42,27.5\nS147,2026-06-08T01,29,78,1012,2.95,133,28.5\nS147,2026-06-08T02,29.1,78,1012,3,249,30.7\nS147,2026-06-08T03,28.6,82,1012,2.3,251,32.1\nS147,2026-06-08T04,30.1,74,1011,1.94,588,32.9\nS147,2026-06-08T05,30.9,68,1010,1.99,678,31.6\nS147,2026-06-08T06,30.4,64,1010,3.65,706,31.9\nS147,2026-06-08T07,29.6,73,1009,0.85,535,32.1\nS147,2026-06-08T08,30.1,68,1009,2.71,467,29.3\nS147,2026-06-08T09,29.2,71,1009,3.31,310,26.5\nS147,2026-06-12T00,25.3,94,1013,1.6,27,26.1\nS147,2026-06-12T01,25.2,96,1014,1.96,169,28.4\nS147,2026-06-12T02,25.1,96,1015,3.53,184,30.6\nS147,2026-06-12T03,25.3,93,1015,3.06,341,27.3\nS147,2026-06-12T04,26.3,90,1015,2.4,399,22.6\nS147,2026-06-12T05,27.6,81,1014,1.93,465,23\nS147,2026-06-12T06,26.5,89,1014,1.55,766,25\nS147,2026-06-12T07,27,82,1012,0.86,190,26.9\nS147,2026-06-12T08,28.1,73,1011,0.9,347,25.8\nS147,2026-06-12T09,28,72,1011,1.63,206,25.4\nS147,2026-06-16T00,25.9,91,1012,1.66,34,26.1\nS147,2026-06-16T01,26.9,85,1012,1.05,138,26.8\nS147,2026-06-16T02,28.3,77,1012,1.57,357,28.1\nS147,2026-06-16T03,29.6,71,1012,2.08,539,29.2\nS147,2026-06-16T04,30.2,70,1012,2.66,594,30.3\nS147,2026-06-16T05,31.1,63,1011,2.77,727,30.1\nS147,2026-06-16T06,31.6,59,1011,3.59,766,31.3\nS147,2026-06-16T07,30.9,62,1010,3.68,524,29.3\nS147,2026-06-16T08,30,67,1009,3.67,353,28.1\nS147,2026-06-16T09,30,67,1008,3.46,391,27.5\nS147,2026-06-20T00,26.5,84,1012,2.28,47,25.6\nS147,2026-06-20T01,26.9,84,1012,0.74,148,27.4\nS147,2026-06-20T02,28,81,1012,1.71,333,28.7\nS147,2026-06-20T03,27,85,1013,3.03,468,27.7\nS147,2026-06-20T04,27.6,83,1012,1.74,424,26.6\nS147,2026-06-20T05,28.5,77,1012,2.8,606,30.1\nS147,2026-06-20T06,29.6,70,1010,2.82,722,30.8\nS147,2026-06-20T07,29.8,70,1009,2.46,724,30.4\nS147,2026-06-20T08,29.7,71,1009,2.44,621,27.9\nS147,2026-06-20T09,29.4,69,1008,2.21,442,29.6\nS147,2026-06-24T00,25,98,1011,0.45,48,24.4\nS147,2026-06-24T01,25.5,99,1011,0.66,62,25.9\nS147,2026-06-24T02,27,89,1011,0.4,231,29.5\nS147,2026-06-24T03,28.7,80,1011,0.7,506,31.4\nS147,2026-06-24T04,29.3,76,1010,1.26,687,30.4\nS147,2026-06-24T05,27.9,83,1010,2.24,703,28.1\nS147,2026-06-24T06,30.1,68,1009,3.32,631,25.7\nS147,2026-06-24T07,27.1,85,1009,2.08,520,28.3\nS147,2026-06-24T08,27.3,85,1009,1.95,355,26.5\nS147,2026-06-24T09,28.4,80,1008,1.4,400,28.5\nS147,2026-06-28T00,27.9,82,1009,1.59,49,26.7\nS147,2026-06-28T01,29.5,72,1010,1.92,210,27.4\nS147,2026-06-28T02,30.4,67,1010,2.26,420,29.6\nS147,2026-06-28T03,31.1,63,1010,2.41,581,31\nS147,2026-06-28T04,31.9,61,1010,2.22,662,30.8\nS147,2026-06-28T05,32.1,59,1009,2.6,610,31.2\nS147,2026-06-28T06,32,58,1009,2.9,530,31.1\nS147,2026-06-28T07,32.4,58,1008,3.29,642,30.7\nS147,2026-06-28T08,31.7,59,1007,4.05,438,31\nS147,2026-06-28T09,31,62,1006,4.12,408,29.8\nS147,2026-07-02T00,25,97,1010,0.57,38,24.6\nS147,2026-07-02T01,26.2,94,1010,0.74,118,25.3\nS147,2026-07-02T02,27.6,85,1010,1.24,298,27.4\nS147,2026-07-02T03,28.1,80,1011,2.11,457,27.1\nS147,2026-07-02T04,28.4,78,1010,2.52,547,28.7\nS147,2026-07-02T05,28.7,76,1010,3.07,687,28.2\nS147,2026-07-02T06,28.5,77,1010,2.74,749,29.7\nS147,2026-07-02T07,28.8,74,1009,2.69,528,28.8\nS147,2026-07-02T08,28.9,72,1008,2.27,545,29.8\nS147,2026-07-02T09,28.8,74,1008,1.88,401,28\nS147,2026-07-06T00,26.1,90,1011,0.64,42,24.8\nS147,2026-07-06T01,27.6,82,1012,0.5,194,26.6\nS147,2026-07-06T02,28.6,75,1012,2.39,288,29.6\nS147,2026-07-06T03,30.1,67,1012,2.31,560,30\nS147,2026-07-06T04,31.2,62,1011,2.43,738,29.5\nS147,2026-07-06T05,31.8,60,1011,2.48,779,31.7\nS147,2026-07-06T06,32.7,56,1010,2.29,726,31.8\nS147,2026-07-06T07,31.7,58,1010,3.2,560,29.1\nS147,2026-07-06T08,31,62,1009,2.91,603,27.5\nS147,2026-07-06T09,30.7,64,1009,1.38,415,27.6\nS147,2026-07-10T00,28,79,1011,2.62,44,26.3\nS147,2026-07-10T01,29,72,1012,3.11,220,27.5\nS147,2026-07-10T02,29.6,67,1012,2.12,381,29.5\nS147,2026-07-10T03,31.1,59,1012,2.78,580,28.8\nS147,2026-07-10T04,31.4,57,1011,3.16,707,30.2\nS147,2026-07-10T05,31.8,57,1010,3.03,803,31.7\nS147,2026-07-10T06,32.2,55,1010,3.56,838,30.1\nS147,2026-07-10T07,32,55,1009,3.59,762,29.9\nS147,2026-07-10T08,31.8,56,1008,3.42,660,29.9\nS147,2026-07-10T09,31.4,57,1008,3.34,495,28.3\nS147,2026-07-14T00,28,79,1010,3.59,40,26.5\nS147,2026-07-14T01,28.8,74,1010,4.23,202,27.1\nS147,2026-07-14T02,29.8,68,1011,4.35,412,28.4\nS147,2026-07-14T03,30.8,62,1011,4.19,589,29.6\nS147,2026-07-14T04,31.3,59,1010,4.39,662,30.4\nS147,2026-07-14T05,31.7,58,1010,4.11,733,30.3\nS147,2026-07-14T06,32.9,52,1009,4.52,798,30.8\nS147,2026-07-14T07,32.3,53,1009,4.44,744,31\nS147,2026-07-14T08,32,53,1008,4.08,587,29\nS147,2026-07-14T09,31.4,55,1008,4.03,428,28.1\nS147,2026-07-18T00,27.8,83,1011,1.86,42,26.5\nS147,2026-07-18T01,29,75,1012,2.03,206,27.6\nS147,2026-07-18T02,29.8,69,1012,2.64,377,29.9\nS147,2026-07-18T03,30.6,64,1012,2.41,534,30.2\nS147,2026-07-18T04,31.7,58,1011,2.59,711,31.3\nS147,2026-07-18T05,32.3,55,1010,2.57,822,31.2\nS147,2026-07-18T06,33.7,51,1010,2.94,848,32\nS147,2026-07-18T07,32.8,52,1008,3.02,745,30.8\nS147,2026-07-18T08,31.8,54,1008,3.54,627,31.1\nS147,2026-07-18T09,31.5,58,1008,2.36,390,26.1\nS147,2026-07-22T00,28,78,1011,2.29,42,26.3\nS147,2026-07-22T01,29.1,71,1012,2.02,202,27.4\nS147,2026-07-22T02,29.8,66,1013,2.21,431,29.9\nS147,2026-07-22T03,30.6,63,1012,1.9,560,31.3\nS147,2026-07-22T04,30.5,64,1012,2.33,608,25.6\nS147,2026-07-22T05,30.5,63,1012,2.61,697,25.6\nS147,2026-07-22T06,27.6,77,1012,3.75,536,24.9\nS147,2026-07-22T07,27.1,80,1011,3.65,497,25\nS147,2026-07-22T08,27.7,77,1010,2.6,438,26.9\nS147,2026-07-22T09,28.1,75,1010,2.23,429,26.6\nS147,2026-07-26T00,24.9,96,1009,1.01,37,25.9\nS147,2026-07-26T01,25.6,94,1010,1.95,134,24.9\nS147,2026-07-26T02,26.1,92,1010,1.25,214,26.5\nS147,2026-07-26T03,27.6,82,1010,2.3,444,27.4\nS147,2026-07-26T04,28,78,1010,3.1,597,26.2\nS147,2026-07-26T05,28.4,79,1009,2.58,654,26.3\nS147,2026-07-26T06,28.2,74,1009,3.03,500,27.3\nS147,2026-07-26T07,27.9,74,1008,3.83,427,26.3\nS147,2026-07-26T08,28.3,74,1008,3.1,519,28.6\nS147,2026-07-26T09,28.7,72,1008,2.51,362,28.8\nS148,2026-04-25T00,27.9,88,1008,2.1,74,26.8\nS148,2026-04-25T01,29.2,80,1009,1.66,288,28.7\nS148,2026-04-25T02,30.3,72,1010,2.48,516,30.7\nS148,2026-04-25T03,30.5,70,1010,2.62,660,30.7\nS148,2026-04-25T04,30.4,69,1009,3.1,734,31.5\nS148,2026-04-25T05,31.2,67,1008,2.46,823,31.3\nS148,2026-04-25T06,32.2,61,1007,3.55,922,32\nS148,2026-04-25T07,31.8,62,1006,3.89,778,31.9\nS148,2026-04-25T08,31.3,65,1006,3.92,666,31.6\nS148,2026-04-25T09,30.2,68,1006,3.15,508,30.6\nS148,2026-04-29T00,27.8,91,1008,1.53,54,26.5\nS148,2026-04-29T01,27.6,84,1009,2.4,273,28.9\nS148,2026-04-29T02,28.8,80,1010,2.25,418,30.3\nS148,2026-04-29T03,30,75,1010,2.48,637,31.7\nS148,2026-04-29T04,30.6,70,1009,2.64,777,31.2\nS148,2026-04-29T05,31.3,67,1008,2.41,930,30.1\nS148,2026-04-29T06,32.1,60,1007,2.52,889,29.8\nS148,2026-04-29T07,32.4,58,1006,2.31,844,31.1\nS148,2026-04-29T08,32.1,58,1005,2.7,676,28.1\nS148,2026-04-29T09,31.6,58,1005,2.65,486,28.4\nS148,2026-05-03T00,27.1,88,1008,2.13,55,26.3\nS148,2026-05-03T01,28.6,78,1008,1.64,242,27.8\nS148,2026-05-03T02,29.8,72,1009,1.85,437,30\nS148,2026-05-03T03,30.6,70,1009,1.57,575,30.6\nS148,2026-05-03T04,31.4,67,1009,1.6,738,31.7\nS148,2026-05-03T05,31.9,64,1008,2.1,812,27.8\nS148,2026-05-03T06,31.8,60,1008,2.35,701,25.9\nS148,2026-05-03T07,28.1,79,1007,3.65,527,26.6\nS148,2026-05-03T08,27.3,85,1006,0.43,335,26.1\nS148,2026-05-03T09,28.1,79,1006,1.5,279,26.2\nS148,2026-05-07T00,27,92,1007,0.87,52,25.9\nS148,2026-05-07T01,28,87,1008,1,189,27.5\nS148,2026-05-07T02,28.3,82,1008,1.61,335,27.1\nS148,2026-05-07T03,29.1,77,1008,1.57,552,28.9\nS148,2026-05-07T04,29.8,74,1008,2.11,759,30.1\nS148,2026-05-07T05,29.4,77,1007,2.2,745,30\nS148,2026-05-07T06,29.9,75,1006,1.51,676,28.4\nS148,2026-05-07T07,28.8,80,1006,2.22,564,30.7\nS148,2026-05-07T08,28.8,78,1005,1.93,378,31.1\nS148,2026-05-07T09,28.9,77,1004,1.51,395,27.7\nS148,2026-05-11T00,27,90,1008,0.85,65,26.5\nS148,2026-05-11T01,28.6,83,1009,0.79,241,28.3\nS148,2026-05-11T02,29.8,75,1009,0,464,29.5\nS148,2026-05-11T03,30.7,68,1010,0.87,647,29.1\nS148,2026-05-11T04,31.1,66,1009,1.45,729,29.7\nS148,2026-05-11T05,31.3,65,1008,2.08,839,26.5\nS148,2026-05-11T06,29.8,71,1008,1.7,748,30.8\nS148,2026-05-11T07,30.5,70,1006,2.59,696,29.3\nS148,2026-05-11T08,30.8,70,1005,2.04,629,26.5\nS148,2026-05-11T09,30.3,71,1005,1.28,385,27.8\nS148,2026-05-15T00,25.6,97,1008,1.42,51,25.6\nS148,2026-05-15T01,25.4,99,1008,2.58,64,26.8\nS148,2026-05-15T02,25.5,95,1009,0.96,123,25.2\nS148,2026-05-15T03,25.7,88,1010,1.52,171,23.8\nS148,2026-05-15T04,25.4,95,1009,2,121,23.9\nS148,2026-05-15T05,25.5,95,1008,1.88,116,24.8\nS148,2026-05-15T06,26.3,90,1007,3.59,213,26.5\nS148,2026-05-15T07,27.9,80,1006,3.78,553,27.7\nS148,2026-05-15T08,28.2,77,1005,2.99,454,26.4\nS148,2026-05-15T09,28.5,74,1005,2.76,444,27\nS148,2026-05-19T00,27.4,90,1008,0.89,62,25.9\nS148,2026-05-19T01,28.9,82,1009,0.67,241,28.4\nS148,2026-05-19T02,29.8,78,1008,0.86,444,29.3\nS148,2026-05-19T03,30,78,1008,1.38,462,28.9\nS148,2026-05-19T04,29.9,78,1008,1.41,416,31.7\nS148,2026-05-19T05,30.2,76,1007,1.4,504,30.7\nS148,2026-05-19T06,31.2,73,1006,2.3,788,30.4\nS148,2026-05-19T07,30.1,80,1006,0.49,693,30.5\nS148,2026-05-19T08,30,78,1005,1.45,492,28.2\nS148,2026-05-19T09,30.3,76,1004,0.58,466,25\nS148,2026-05-23T00,28.6,83,1010,1.06,65,27\nS148,2026-05-23T01,29.6,76,1011,1.71,249,28.5\nS148,2026-05-23T02,30.1,74,1011,1.82,467,28.1\nS148,2026-05-23T03,30.5,72,1011,1.67,608,30.3\nS148,2026-05-23T04,29.9,73,1011,2.27,707,30.4\nS148,2026-05-23T05,30.3,71,1010,2.71,762,27.7\nS148,2026-05-23T06,28.5,81,1009,4.01,477,26\nS148,2026-05-23T07,29.7,77,1009,2.3,681,26.1\nS148,2026-05-23T08,30,74,1008,1.64,598,26.9\nS148,2026-05-23T09,30,74,1008,1.35,422,27.2\nS148,2026-05-27T00,26.9,88,1011,1.8,48,25.6\nS148,2026-05-27T01,28.2,83,1011,1.61,254,28.5\nS148,2026-05-27T02,29.5,76,1011,0.87,465,28.7\nS148,2026-05-27T03,30.2,73,1011,2.09,641,29.3\nS148,2026-05-27T04,30.8,70,1011,1.99,797,31.1\nS148,2026-05-27T05,31.2,68,1010,1.43,681,30.9\nS148,2026-05-27T06,31.3,64,1009,3.71,666,29.1\nS148,2026-05-27T07,32,59,1009,3.29,676,29.6\nS148,2026-05-27T08,31.3,61,1008,3.85,621,29\nS148,2026-05-27T09,30.3,69,1008,3.33,422,28\nS148,2026-05-31T00,28.5,79,1009,3.31,65,27\nS148,2026-05-31T01,29.1,77,1009,2.23,253,28.4\nS148,2026-05-31T02,28.9,79,1010,2.17,454,28.5\nS148,2026-05-31T03,29.3,77,1010,0.81,562,29.3\nS148,2026-05-31T04,30.7,71,1009,1.2,728,30.9\nS148,2026-05-31T05,31.4,68,1009,1.51,837,29.9\nS148,2026-05-31T06,29.9,73,1008,1.3,762,30.6\nS148,2026-05-31T07,30.1,74,1008,2.2,611,26.6\nS148,2026-05-31T08,30.2,72,1007,2.02,605,26.2\nS148,2026-05-31T09,30,72,1007,1.08,389,26.4\nS148,2026-06-04T00,28.8,77,1008,3.09,63,27.6\nS148,2026-06-04T01,29.6,78,1009,3.56,212,28\nS148,2026-06-04T02,30,72,1010,4.16,389,30\nS148,2026-06-04T03,30.7,69,1010,3.99,518,30.2\nS148,2026-06-04T04,31.8,65,1009,4.27,734,29.8\nS148,2026-06-04T05,32.3,63,1008,3.67,829,30.1\nS148,2026-06-04T06,32.6,60,1007,3.74,788,31.2\nS148,2026-06-04T07,32.8,58,1006,4.63,735,30.4\nS148,2026-06-04T08,32.5,57,1006,3.4,621,29.9\nS148,2026-06-04T09,32.2,59,1006,0.87,416,28.9\nS148,2026-06-08T00,28.1,86,1010,1.69,47,27\nS148,2026-06-08T01,29,77,1011,3,155,27.9\nS148,2026-06-08T02,28.4,81,1011,2.72,192,30.2\nS148,2026-06-08T03,28.5,83,1011,2.21,291,30.3\nS148,2026-06-08T04,30,75,1010,1.91,583,29.7\nS148,2026-06-08T05,30.6,69,1010,2.04,682,30.9\nS148,2026-06-08T06,31.2,61,1010,3.6,730,28.7\nS148,2026-06-08T07,28.4,79,1008,1.06,556,29.6\nS148,2026-06-08T08,29.4,72,1009,2.17,455,28.3\nS148,2026-06-08T09,28.9,73,1008,2.57,322,23.9\nS148,2026-06-12T00,25.7,95,1013,1.58,31,25.8\nS148,2026-06-12T01,25,95,1014,0.52,155,26.9\nS148,2026-06-12T02,25,96,1015,2.71,226,28.2\nS148,2026-06-12T03,25.1,96,1014,2.26,402,30.3\nS148,2026-06-12T04,26,92,1014,1.31,388,23.6\nS148,2026-06-12T05,27.9,79,1013,1.56,605,22.6\nS148,2026-06-12T06,27.3,83,1013,2,701,24.2\nS148,2026-06-12T07,27.2,80,1012,1.5,245,24.9\nS148,2026-06-12T08,27.8,74,1010,0.64,323,24.8\nS148,2026-06-12T09,28,71,1010,1.62,272,24.8\nS148,2026-06-16T00,25.6,93,1011,1.45,34,25.9\nS148,2026-06-16T01,26.5,91,1011,1.06,132,26.7\nS148,2026-06-16T02,28,81,1012,1.59,352,27.7\nS148,2026-06-16T03,29.3,73,1011,2.13,547,28.3\nS148,2026-06-16T04,29.8,72,1011,3.05,621,29.3\nS148,2026-06-16T05,30.2,70,1010,3.48,723,29.2\nS148,2026-06-16T06,30.7,63,1010,3.94,763,29.2\nS148,2026-06-16T07,30.5,64,1009,3.9,474,28.5\nS148,2026-06-16T08,29.9,68,1008,4.37,381,27.9\nS148,2026-06-16T09,29.7,69,1008,3.86,406,27.9\nS148,2026-06-20T00,27.9,81,1010,0.53,43,25.9\nS148,2026-06-20T01,27.9,80,1011,1.45,195,27.1\nS148,2026-06-20T02,29.1,75,1011,1.27,362,29.4\nS148,2026-06-20T03,28.3,76,1012,2.97,534,26.1\nS148,2026-06-20T04,28.1,78,1011,1.56,433,27.5\nS148,2026-06-20T05,29.4,72,1011,2.42,666,29.6\nS148,2026-06-20T06,30.7,63,1010,3.01,745,30.4\nS148,2026-06-20T07,30.7,63,1009,2.62,744,28.7\nS148,2026-06-20T08,30.8,61,1008,2.25,628,29.9\nS148,2026-06-20T09,30.3,62,1007,2.09,446,27.8\nS148,2026-06-24T00,25,97,1010,0.9,48,24.6\nS148,2026-06-24T01,25.7,97,1010,0.47,60,25\nS148,2026-06-24T02,26.9,90,1010,0.72,237,27.7\nS148,2026-06-24T03,28.7,80,1010,1.14,556,27.4\nS148,2026-06-24T04,29.5,75,1010,1.48,733,27.6\nS148,2026-06-24T05,28.4,80,1009,2.41,712,29.3\nS148,2026-06-24T06,29.7,70,1008,2.59,661,30.9\nS148,2026-06-24T07,28.2,79,1008,2.53,566,27.8\nS148,2026-06-24T08,27.7,82,1008,2.66,422,27.1\nS148,2026-06-24T09,28.1,81,1007,1.24,384,28.3\nS148,2026-06-28T00,27.6,84,1009,0.69,48,26.5\nS148,2026-06-28T01,29,77,1009,1.57,200,27.7\nS148,2026-06-28T02,29.8,72,1009,2.42,421,29\nS148,2026-06-28T03,30.4,69,1010,2.61,590,29.3\nS148,2026-06-28T04,30.9,67,1009,2.3,611,28.8\nS148,2026-06-28T05,31.3,63,1009,2.62,614,29.6\nS148,2026-06-28T06,31.3,63,1008,2.57,591,29.1\nS148,2026-06-28T07,31.6,60,1007,2.72,605,30\nS148,2026-06-28T08,31,62,1006,3.74,467,29.6\nS148,2026-06-28T09,30.6,63,1006,4.39,405,28.8\nS148,2026-07-02T00,24.8,96,1009,0.64,41,24.5\nS148,2026-07-02T01,26,93,1010,0.65,108,25.4\nS148,2026-07-02T02,27.7,84,1010,1.39,335,26.4\nS148,2026-07-02T03,28.6,76,1010,2.41,527,26.8\nS148,2026-07-02T04,28.9,74,1009,2.93,588,27.1\nS148,2026-07-02T05,29.3,72,1009,3.31,734,27.4\nS148,2026-07-02T06,29,73,1009,3.05,741,28.2\nS148,2026-07-02T07,29.4,70,1008,3.02,546,27.3\nS148,2026-07-02T08,29.6,68,1008,2.68,549,28.1\nS148,2026-07-02T09,29.3,70,1007,2.16,417,27.4\nS148,2026-07-06T00,26,89,1011,0.81,41,25.4\nS148,2026-07-06T01,27,87,1011,1.36,175,26.5\nS148,2026-07-06T02,27.6,81,1011,2.34,275,27.3\nS148,2026-07-06T03,29.1,74,1011,2.3,574,29.5\nS148,2026-07-06T04,29.9,71,1010,3,742,28.4\nS148,2026-07-06T05,30.4,68,1010,3.15,778,29.5\nS148,2026-07-06T06,31.4,64,1010,2.51,780,28.1\nS148,2026-07-06T07,31.2,62,1009,3.1,567,29.5\nS148,2026-07-06T08,30.7,63,1008,2.74,582,29.9\nS148,2026-07-06T09,30.3,64,1008,1.75,422,27.5\nS148,2026-07-10T00,28.3,77,1010,3.29,45,26.4\nS148,2026-07-10T01,29,74,1011,3.69,221,27.2\nS148,2026-07-10T02,27.9,79,1012,2.52,401,28.7\nS148,2026-07-10T03,29.6,68,1011,2.12,549,29.7\nS148,2026-07-10T04,30.9,61,1011,2.66,717,28.9\nS148,2026-07-10T05,31.3,59,1010,2.46,773,29.7\nS148,2026-07-10T06,31.7,58,1009,2.92,850,28.6\nS148,2026-07-10T07,31.7,58,1008,3.18,756,28.8\nS148,2026-07-10T08,31.5,58,1008,3.48,659,29.4\nS148,2026-07-10T09,31.1,59,1008,3.49,496,27.2\nS148,2026-07-14T00,27.8,79,1009,3.59,42,26.3\nS148,2026-07-14T01,28.2,77,1010,4.59,213,27.6\nS148,2026-07-14T02,29.2,72,1010,4.74,403,28\nS148,2026-07-14T03,30.3,66,1010,4.61,578,28.5\nS148,2026-07-14T04,30.7,63,1010,4.45,638,29.3\nS148,2026-07-14T05,31.1,61,1009,4.05,725,29.3\nS148,2026-07-14T06,32.2,56,1009,4.19,781,28.4\nS148,2026-07-14T07,31.7,57,1008,4.54,739,28\nS148,2026-07-14T08,31.4,57,1008,4.44,586,27\nS148,2026-07-14T09,30.8,59,1008,4.53,413,27\nS148,2026-07-18T00,28.1,79,1010,2.55,43,26.2\nS148,2026-07-18T01,28.9,74,1011,2.86,212,27.5\nS148,2026-07-18T02,29.6,70,1011,3.31,382,27.9\nS148,2026-07-18T03,30.2,66,1011,3.17,535,28.9\nS148,2026-07-18T04,31.1,61,1010,3.22,722,28\nS148,2026-07-18T05,31.8,57,1010,3.27,833,29.3\nS148,2026-07-18T06,32.8,53,1009,3.7,859,28.9\nS148,2026-07-18T07,32.4,53,1008,4.18,756,28.1\nS148,2026-07-18T08,32.3,53,1008,3.68,644,28\nS148,2026-07-18T09,30.7,60,1008,3.12,423,26.9\nS148,2026-07-22T00,28.6,72,1011,2.93,45,26.1\nS148,2026-07-22T01,29.5,67,1012,2.78,207,26.7\nS148,2026-07-22T02,30.2,63,1012,2.62,432,27\nS148,2026-07-22T03,30.7,61,1012,2.28,521,28.8\nS148,2026-07-22T04,31.2,60,1011,1.49,634,27.2\nS148,2026-07-22T05,30.5,61,1011,2.57,700,23.1\nS148,2026-07-22T07,28.1,74,1011,3.83,549,24.7\nS148,2026-07-22T08,28.8,69,1009,3,472,24.8\nS148,2026-07-22T09,28.8,70,1009,2.31,445,25.5\nS148,2026-07-26T00,24.9,95,1008,0.91,37,25.9\nS148,2026-07-26T01,25.6,93,1009,2.44,145,24.1\nS148,2026-07-26T02,26.1,91,1009,1,202,25.5\nS148,2026-07-26T03,27.4,83,1009,2.25,418,27.2\nS148,2026-07-26T04,28.4,76,1009,3.55,614,26.7\nS148,2026-07-26T05,28.4,79,1009,1.96,583,25.2\nS148,2026-07-26T06,27.1,81,1009,2.92,521,26.2\nS148,2026-07-26T07,28.7,70,1007,3.83,477,25.9\nS148,2026-07-26T08,29,70,1007,3.66,484,28.4\nS148,2026-07-26T09,28.8,72,1007,2.89,416,28.9\nS149,2026-04-01T00,26.6,88,1009,2.17,54,25.1\nS149,2026-04-01T01,28.1,79,1010,2.41,265,26.1\nS149,2026-04-01T02,29.4,70,1010,2.29,507,29.2\nS149,2026-04-01T03,30.6,64,1011,2.04,714,30\nS149,2026-04-01T04,31.7,58,1010,1.92,892,29.2\nS149,2026-04-01T05,32.2,55,1009,2.11,919,29\nS149,2026-04-01T06,32.3,53,1008,2.3,941,30.3\nS149,2026-04-01T07,32,54,1007,2.95,829,30\nS149,2026-04-01T08,31.9,54,1006,3.03,672,30.4\nS149,2026-04-01T09,31.7,54,1006,3.15,506,29.8\nS149,2026-04-05T00,27,85,1008,2.15,56,25.8\nS149,2026-04-05T01,28.5,75,1008,0.5,265,26.6\nS149,2026-04-05T02,29.9,69,1009,1.38,507,29.7\nS149,2026-04-05T03,31.3,61,1009,0.62,681,28.6\nS149,2026-04-05T04,31.8,59,1009,1.52,829,29.8\nS149,2026-04-05T05,31.6,61,1008,3.19,677,30.6\nS149,2026-04-05T06,31.6,56,1007,3.74,808,30.6\nS149,2026-04-05T07,31.2,54,1006,2.79,730,30.3\nS149,2026-04-05T08,31.4,54,1005,2.4,576,27.8\nS149,2026-04-05T09,30.9,60,1005,2.62,440,27.4\nS149,2026-04-09T00,26.4,89,1010,1.1,54,26\nS149,2026-04-09T01,26.1,92,1011,1.71,180,25.9\nS149,2026-04-09T02,27.6,85,1012,1.6,399,29.6\nS149,2026-04-09T03,28.8,79,1012,1.25,594,27.3\nS149,2026-04-09T04,29.4,74,1012,0.89,702,31.2\nS149,2026-04-09T05,30.2,71,1010,1.11,820,27.7\nS149,2026-04-09T06,30,76,1010,2.02,852,27.5\nS149,2026-04-09T07,27.4,86,1009,2.2,697,27.7\nS149,2026-04-09T08,28,83,1008,1.61,395,27.3\nS149,2026-04-09T09,28.4,81,1008,1.65,380,27.7\nS149,2026-04-13T00,27.8,91,1009,1.27,68,26.2\nS149,2026-04-13T01,28.8,83,1010,2.23,261,27.4\nS149,2026-04-13T02,29.8,75,1010,3.18,480,27.8\nS149,2026-04-13T03,30.3,72,1010,3.76,678,29.7\nS149,2026-04-13T04,30.5,71,1010,2.55,759,28.7\nS149,2026-04-13T05,30.8,68,1009,2.53,912,29.9\nS149,2026-04-13T06,30.5,66,1008,3.75,860,30.2\nS149,2026-04-13T07,30.9,68,1006,3.21,800,27.4\nS149,2026-04-13T08,31.1,67,1006,2.89,712,27.5\nS149,2026-04-13T09,30,68,1006,4.19,446,28.8\nS149,2026-04-17T00,28.6,74,1008,1.78,67,26.3\nS149,2026-04-17T01,29.4,70,1009,1.62,283,27\nS149,2026-04-17T02,30.3,67,1010,2.28,499,29.7\nS149,2026-04-17T03,30.8,65,1010,3.16,694,29.6\nS149,2026-04-17T04,31.1,66,1010,3.29,843,29.5\nS149,2026-04-17T05,31,65,1009,2.74,857,29.4\nS149,2026-04-17T06,29.8,68,1008,3.5,845,30.8\nS149,2026-04-17T07,30.5,65,1007,2.33,770,30.4\nS149,2026-04-17T08,30.9,63,1006,1.27,675,28\nS149,2026-04-17T09,30.8,61,1005,1.27,456,27.5\nS149,2026-04-21T00,24.8,93,1008,1.38,51,26.1\nS149,2026-04-21T01,26.5,85,1009,1.05,172,27.1\nS149,2026-04-21T02,27.8,76,1009,0.95,383,28.3\nS149,2026-04-21T03,29.7,69,1009,1.03,620,27\nS149,2026-04-21T04,31.1,62,1009,0.11,824,25.4\nS149,2026-04-21T05,31.3,62,1008,1.11,900,26.3\nS149,2026-04-21T06,26.1,87,1008,1.79,759,25.5\nS149,2026-04-21T07,28.1,77,1006,2.62,382,24.3\nS149,2026-04-21T08,28.2,76,1007,2.33,582,24.5\nS149,2026-04-21T09,26.2,81,1006,2.13,94,24.2\nS149,2026-04-25T00,27.9,88,1008,2.1,74,26.4\nS149,2026-04-25T01,29.2,80,1008,1.66,288,27\nS149,2026-04-25T02,30.3,72,1009,2.48,516,30.1\nS149,2026-04-25T03,30.5,70,1009,2.62,660,30.4\nS149,2026-04-25T04,30.4,69,1009,3.1,734,31.1\nS149,2026-04-25T05,31.2,67,1008,2.46,823,31.4\nS149,2026-04-25T06,32.2,61,1007,3.55,922,31.8\nS149,2026-04-25T07,31.8,62,1006,3.89,778,31.3\nS149,2026-04-25T08,31.3,65,1005,3.92,666,30.6\nS149,2026-04-25T09,30.2,68,1006,3.15,508,29.7\nS149,2026-04-29T00,27.8,91,1008,1.53,54,26.7\nS149,2026-04-29T01,27.6,84,1009,2.4,273,27.6\nS149,2026-04-29T02,28.8,80,1010,2.25,418,28.9\nS149,2026-04-29T03,30,75,1009,2.48,637,29.1\nS149,2026-04-29T04,30.6,70,1009,2.64,777,30.6\nS149,2026-04-29T05,31.3,67,1008,2.41,930,29.9\nS149,2026-04-29T06,32.1,60,1007,2.52,889,30.7\nS149,2026-04-29T07,32.4,58,1006,2.31,844,29.5\nS149,2026-04-29T08,32.1,58,1005,2.7,676,31.1\nS149,2026-04-29T09,31.6,58,1005,2.65,486,28.9\nS149,2026-05-03T00,27.1,88,1007,2.13,55,26\nS149,2026-05-03T01,28.6,78,1008,1.64,242,27.1\nS149,2026-05-03T02,29.8,72,1009,1.85,437,30.5\nS149,2026-05-03T03,30.6,70,1009,1.57,575,31.1\nS149,2026-05-03T04,31.4,67,1009,1.6,738,30.6\nS149,2026-05-03T05,31.9,64,1008,2.1,812,27.9\nS149,2026-05-03T06,31.8,60,1007,2.35,701,26.8\nS149,2026-05-03T07,28.1,79,1007,3.65,527,26.6\nS149,2026-05-03T08,27.3,85,1006,0.43,335,26.1\nS149,2026-05-03T09,28.1,79,1005,1.5,279,25.7\nS149,2026-05-07T00,27,92,1007,0.87,52,25.8\nS149,2026-05-07T01,28,87,1008,1,189,27.7\nS149,2026-05-07T02,28.3,82,1008,1.61,335,28.3\nS149,2026-05-07T03,29.1,77,1008,1.57,552,29.1\nS149,2026-05-07T04,29.8,74,1008,2.11,759,30.4\nS149,2026-05-07T05,29.4,77,1007,2.2,745,30.6\nS149,2026-05-07T06,29.9,75,1006,1.51,676,28.8\nS149,2026-05-07T07,28.8,79,1005,2.22,564,31.2\nS149,2026-05-07T08,28.8,78,1004,1.93,378,31.1\nS149,2026-05-07T09,28.9,77,1003,1.51,395,27.7\nS149,2026-05-11T00,27,90,1008,0.85,65,26.4\nS149,2026-05-11T01,28.6,83,1009,0.79,241,27.5\nS149,2026-05-11T02,29.8,75,1009,0,464,28\nS149,2026-05-11T03,30.7,68,1009,0.87,647,30.3\nS149,2026-05-11T04,31.1,66,1009,1.45,729,27.7\nS149,2026-05-11T05,31.3,65,1008,2.08,839,28.3\nS149,2026-05-11T06,29.8,71,1007,1.7,748,30.5\nS149,2026-05-11T07,30.5,70,1006,2.59,696,28.4\nS149,2026-05-11T08,30.8,70,1005,2.04,629,26.3\nS149,2026-05-11T09,30.3,71,1004,1.28,385,28\nS149,2026-05-15T00,25.6,97,1008,1.42,51,25.7\nS149,2026-05-15T01,25.4,99,1008,2.58,64,26.7\nS149,2026-05-15T02,25.5,95,1009,0.96,123,24.6\nS149,2026-05-15T03,25.7,88,1009,1.52,171,24\nS149,2026-05-15T04,25.4,95,1009,2,121,24\nS149,2026-05-15T05,25.5,95,1008,1.88,116,24.9\nS149,2026-05-15T06,26.3,90,1007,3.59,213,25.6\nS149,2026-05-15T07,27.9,80,1005,3.78,553,27.9\nS149,2026-05-15T08,28.2,77,1005,2.99,454,26.6\nS149,2026-05-15T09,28.5,74,1005,2.76,444,26.6\nS149,2026-05-19T00,27.4,90,1008,0.89,62,25.5\nS149,2026-05-19T01,28.9,82,1008,0.67,241,27.4\nS149,2026-05-19T02,29.8,78,1008,0.86,444,30.9\nS149,2026-05-19T03,30,78,1008,1.38,462,30.5\nS149,2026-05-19T04,29.9,78,1008,1.41,416,29.6\nS149,2026-05-19T05,30.2,76,1007,1.4,504,31.3\nS149,2026-05-19T06,31.2,73,1006,2.3,788,30.8\nS149,2026-05-19T07,30.1,80,1006,0.49,693,30.8\nS149,2026-05-19T08,30,78,1005,1.45,492,28.3\nS149,2026-05-19T09,30.3,76,1004,0.58,466,26.7\nS149,2026-05-23T00,28.6,83,1010,1.06,65,26.8\nS149,2026-05-23T01,29.6,76,1011,1.71,249,27.6\nS149,2026-05-23T02,30.1,74,1011,1.82,467,27.6\nS149,2026-05-23T03,30.5,72,1011,1.67,608,30.8\nS149,2026-05-23T04,29.9,73,1010,2.27,707,30.7\nS149,2026-05-23T05,30.3,71,1010,2.71,762,27.4\nS149,2026-05-23T06,28.5,81,1009,4.01,477,27.1\nS149,2026-05-23T07,29.7,77,1008,2.3,681,25.8\nS149,2026-05-23T08,30,74,1008,1.64,598,26.8\nS149,2026-05-23T09,30,74,1008,1.35,422,27.1\nS149,2026-05-27T00,26.9,88,1011,1.8,48,25.9\nS149,2026-05-27T01,28.2,83,1011,1.61,254,27.4\nS149,2026-05-27T02,29.5,76,1011,0.87,465,29.5\nS149,2026-05-27T03,30.2,73,1011,2.09,641,30.3\nS149,2026-05-27T04,30.8,70,1011,1.99,797,30.6\nS149,2026-05-27T05,31.2,68,1010,1.43,681,31.5\nS149,2026-05-27T06,31.3,64,1009,3.71,666,28.6\nS149,2026-05-27T07,32,59,1008,3.29,676,29.3\nS149,2026-05-27T08,31.3,61,1008,3.85,621,30\nS149,2026-05-27T09,30.3,69,1008,3.33,422,28.1\nS149,2026-05-31T00,28.5,79,1009,3.31,65,26.7\nS149,2026-05-31T01,29.1,77,1009,2.23,253,27.7\nS149,2026-05-31T02,28.9,79,1010,2.17,454,29.8\nS149,2026-05-31T03,29.3,77,1010,0.81,562,30.2\nS149,2026-05-31T04,30.7,71,1009,1.2,728,31.4\nS149,2026-05-31T05,31.4,68,1009,1.51,837,31.4\nS149,2026-05-31T06,29.9,73,1008,1.3,762,31\nS149,2026-05-31T07,30.1,74,1008,2.2,611,27.3\nS149,2026-05-31T08,30.2,72,1007,2.02,605,26.3\nS149,2026-05-31T09,30,72,1007,1.08,389,26.6\nS149,2026-06-04T00,28.8,77,1008,3.09,63,27.3\nS149,2026-06-04T01,29.6,78,1009,3.56,212,27.7\nS149,2026-06-04T02,30,72,1009,4.16,389,29.1\nS149,2026-06-04T03,30.7,69,1009,3.99,518,28.8\nS149,2026-06-04T04,31.8,65,1008,4.27,734,31.2\nS149,2026-06-04T05,32.3,63,1008,3.67,829,31.8\nS149,2026-06-04T06,32.6,60,1007,3.74,788,31.4\nS149,2026-06-04T07,32.8,58,1006,4.63,735,31.6\nS149,2026-06-04T08,32.5,57,1006,3.4,621,30\nS149,2026-06-04T09,32.2,59,1006,0.87,416,28.6\nS149,2026-06-08T00,28.1,86,1010,1.69,47,27\nS149,2026-06-08T01,29,77,1011,3,155,27.9\nS149,2026-06-08T02,28.4,81,1011,2.72,192,31.2\nS149,2026-06-08T03,28.5,83,1011,2.21,291,29.8\nS149,2026-06-08T04,30,75,1010,1.91,583,30.2\nS149,2026-06-08T05,30.6,69,1009,2.04,682,31\nS149,2026-06-08T06,31.2,61,1009,3.6,730,28.8\nS149,2026-06-08T07,28.4,78,1008,1.06,556,29\nS149,2026-06-08T08,29.4,72,1008,2.17,455,28.2\nS149,2026-06-08T09,28.9,73,1008,2.57,322,24.5\nS149,2026-06-12T00,25.7,95,1012,1.58,31,26\nS149,2026-06-12T01,25,95,1014,0.52,155,27.6\nS149,2026-06-12T02,25,96,1014,2.71,226,29\nS149,2026-06-12T03,25.1,96,1014,2.26,402,30.3\nS149,2026-06-12T04,26,92,1014,1.31,388,23.2\nS149,2026-06-12T05,27.9,79,1013,1.56,605,22.7\nS149,2026-06-12T06,27.3,83,1013,2,701,25.2\nS149,2026-06-12T07,27.2,80,1012,1.5,245,25.2\nS149,2026-06-12T08,27.8,74,1010,0.64,323,25.7\nS149,2026-06-12T09,28,71,1010,1.62,272,24.8\nS149,2026-06-16T00,25.6,93,1011,1.45,34,25.7\nS149,2026-06-16T01,26.5,91,1011,1.06,132,26.7\nS149,2026-06-16T02,28,81,1011,1.59,352,27.8\nS149,2026-06-16T03,29.3,73,1011,2.13,547,28.3\nS149,2026-06-16T04,29.8,72,1011,3.05,621,29.9\nS149,2026-06-16T05,30.2,70,1010,3.48,723,29.1\nS149,2026-06-16T06,30.7,63,1010,3.94,763,30.3\nS149,2026-06-16T07,30.5,64,1009,3.9,474,28.4\nS149,2026-06-16T08,29.9,68,1008,4.37,381,28.2\nS149,2026-06-16T09,29.7,69,1008,3.86,406,29.2\nS149,2026-06-20T00,27.9,81,1010,0.53,43,25.7\nS149,2026-06-20T01,27.9,80,1011,1.45,195,26.8\nS149,2026-06-20T02,29.1,75,1011,1.27,362,29.7\nS149,2026-06-20T03,28.3,76,1012,2.97,534,24.6\nS149,2026-06-20T04,28.1,78,1011,1.56,433,26.3\nS149,2026-06-20T05,29.4,72,1011,2.42,666,28.1\nS149,2026-06-20T06,30.7,63,1009,3.01,745,31.1\nS149,2026-06-20T07,30.7,63,1008,2.62,744,29.4\nS149,2026-06-20T08,30.8,61,1008,2.25,628,28.9\nS149,2026-06-20T09,30.3,62,1007,2.09,446,29.1\nS149,2026-06-24T00,25,97,1010,0.9,48,24.7\nS149,2026-06-24T01,25.7,97,1010,0.47,60,25\nS149,2026-06-24T02,26.9,90,1010,0.72,237,29.3\nS149,2026-06-24T03,28.7,80,1010,1.14,556,29.2\nS149,2026-06-24T04,29.5,75,1010,1.48,733,28.1\nS149,2026-06-24T05,28.4,80,1009,2.41,712,29.5\nS149,2026-06-24T06,29.7,70,1008,2.59,661,28.7\nS149,2026-06-24T07,28.2,79,1008,2.53,566,27.6\nS149,2026-06-24T08,27.7,82,1008,2.66,422,27.2\nS149,2026-06-24T09,28.1,81,1007,1.24,384,29.4\nS149,2026-06-28T00,27.6,84,1008,0.69,48,26.6\nS149,2026-06-28T01,29,77,1009,1.57,200,27.2\nS149,2026-06-28T02,29.8,72,1009,2.42,421,28.7\nS149,2026-06-28T03,30.4,69,1010,2.61,590,30.1\nS149,2026-06-28T04,30.9,67,1009,2.3,611,29.7\nS149,2026-06-28T05,31.3,63,1008,2.62,614,29.7\nS149,2026-06-28T06,31.3,63,1008,2.57,591,30\nS149,2026-06-28T07,31.6,60,1007,2.72,605,29.8\nS149,2026-06-28T08,31,62,1006,3.74,467,29.8\nS149,2026-06-28T09,30.6,63,1005,4.39,405,28.9\nS149,2026-07-02T00,24.8,96,1009,0.64,41,24.6\nS149,2026-07-02T01,26,93,1010,0.65,108,25.1\nS149,2026-07-02T02,27.7,84,1010,1.39,335,27.2\nS149,2026-07-02T03,28.6,76,1010,2.41,527,26.9\nS149,2026-07-02T04,28.9,74,1009,2.93,588,27.3\nS149,2026-07-02T05,29.3,72,1009,3.31,734,27.2\nS149,2026-07-02T06,29,73,1008,3.05,741,28.3\nS149,2026-07-02T07,29.4,70,1008,3.02,546,27.2\nS149,2026-07-02T08,29.6,68,1007,2.68,549,28.8\nS149,2026-07-02T09,29.3,70,1007,2.16,417,27.3\nS149,2026-07-06T00,26,89,1010,0.81,41,25.1\nS149,2026-07-06T01,27,87,1011,1.36,175,26.1\nS149,2026-07-06T02,27.6,81,1011,2.34,275,28.3\nS149,2026-07-06T03,29.1,74,1011,2.3,574,29\nS149,2026-07-06T04,29.9,71,1010,3,742,28.2\nS149,2026-07-06T05,30.4,68,1010,3.15,778,29.8\nS149,2026-07-06T06,31.4,64,1009,2.51,780,28.9\nS149,2026-07-06T07,31.2,62,1009,3.1,567,28.8\nS149,2026-07-06T08,30.7,63,1008,2.74,582,29.8\nS149,2026-07-06T09,30.3,64,1008,1.75,422,27.8\nS149,2026-07-10T00,28.3,77,1010,3.29,45,26.2\nS149,2026-07-10T01,29,74,1011,3.69,221,26.8\nS149,2026-07-10T02,27.9,79,1012,2.52,401,29.3\nS149,2026-07-10T03,29.6,68,1011,2.12,549,29.8\nS149,2026-07-10T04,30.9,61,1010,2.66,717,30.5\nS149,2026-07-10T05,31.3,59,1009,2.46,773,31\nS149,2026-07-10T06,31.7,58,1009,2.92,850,29.5\nS149,2026-07-10T07,31.7,58,1008,3.18,756,29\nS149,2026-07-10T08,31.5,58,1007,3.48,659,29.8\nS149,2026-07-10T09,31.1,59,1007,3.49,496,27.6\nS149,2026-07-14T00,27.8,79,1009,3.59,42,26.3\nS149,2026-07-14T01,28.2,77,1010,4.59,213,26.8\nS149,2026-07-14T02,29.2,72,1010,4.74,403,28.5\nS149,2026-07-14T03,30.3,66,1010,4.61,578,28.8\nS149,2026-07-14T04,30.7,63,1010,4.45,638,29.4\nS149,2026-07-14T05,31.1,61,1009,4.05,725,28.6\nS149,2026-07-14T06,32.2,56,1008,4.19,781,28.4\nS149,2026-07-14T07,31.7,57,1008,4.54,739,27.6\nS149,2026-07-14T08,31.4,57,1008,4.44,586,26.9\nS149,2026-07-14T09,30.8,59,1007,4.53,413,27.5\nS149,2026-07-18T00,28.1,79,1010,2.55,43,25.9\nS149,2026-07-18T01,28.9,74,1011,2.86,212,27\nS149,2026-07-18T02,29.6,70,1011,3.31,382,27.8\nS149,2026-07-18T03,30.2,66,1011,3.17,535,29.3\nS149,2026-07-18T04,31.1,61,1010,3.22,722,28.6\nS149,2026-07-18T05,31.8,57,1009,3.27,833,28.9\nS149,2026-07-18T06,32.8,53,1009,3.7,859,29.4\nS149,2026-07-18T07,32.4,53,1007,4.18,756,29.8\nS149,2026-07-18T08,32.3,53,1007,3.68,644,29.2\nS149,2026-07-18T09,30.7,60,1007,3.12,423,26.5\nS149,2026-07-22T00,28.6,72,1010,2.93,45,26.1\nS149,2026-07-22T01,29.5,67,1011,2.78,207,26.6\nS149,2026-07-22T02,30.2,63,1012,2.62,432,28.6\nS149,2026-07-22T03,30.7,61,1011,2.28,521,29.7\nS149,2026-07-22T04,31.2,60,1011,1.49,634,27.2\nS149,2026-07-22T05,30.5,61,1011,2.57,700,24.1\nS149,2026-07-22T06,27.8,75,1011,3.71,587,24\nS149,2026-07-22T07,28.1,74,1010,3.83,549,24.8\nS149,2026-07-22T08,28.8,69,1009,3,472,25.4\nS149,2026-07-22T09,28.8,70,1009,2.31,445,25.5\nS149,2026-07-26T00,24.9,95,1008,0.91,37,26\nS149,2026-07-26T01,25.6,93,1009,2.44,145,24.4\nS149,2026-07-26T02,26.1,91,1009,1,202,26.1\nS149,2026-07-26T03,27.4,83,1009,2.25,418,27.5\nS149,2026-07-26T04,28.4,76,1009,3.55,614,27\nS149,2026-07-26T05,28.4,79,1008,1.96,583,25.2\nS149,2026-07-26T06,27.1,81,1008,2.92,521,26.3\nS149,2026-07-26T07,28.7,70,1007,3.83,477,26\nS149,2026-07-26T08,29,70,1007,3.66,484,27.9\nS149,2026-07-26T09,28.8,72,1006,2.89,416,28.1\nS150,2026-04-01T00,25.7,94,1009,1.57,51,25.6\nS150,2026-04-01T01,27.7,83,1010,2.05,257,29.3\nS150,2026-04-01T02,29.3,72,1010,2.4,496,29.7\nS150,2026-04-01T03,30.6,65,1011,2.45,704,30\nS150,2026-04-01T04,31.6,62,1010,2.47,879,30.4\nS150,2026-04-01T05,32.4,59,1009,2.45,963,30.3\nS150,2026-04-01T06,32.5,56,1008,2.33,899,29.5\nS150,2026-04-01T07,32.5,55,1007,3.21,804,29.1\nS150,2026-04-01T08,31.5,58,1006,4.11,625,28.2\nS150,2026-04-01T09,29.5,66,1006,2.33,398,27.8\nS150,2026-04-05T00,26.8,86,1008,1.84,57,26.8\nS150,2026-04-05T01,28.6,76,1008,0.85,263,28.7\nS150,2026-04-05T02,30.4,65,1009,0.78,497,29.5\nS150,2026-04-05T03,31.2,61,1009,2.23,675,28.6\nS150,2026-04-05T04,31.4,63,1009,2.06,663,30.8\nS150,2026-04-05T05,32.1,60,1008,2.03,753,28.6\nS150,2026-04-05T06,32.9,54,1007,3.19,727,31.9\nS150,2026-04-05T07,32.1,56,1006,1.9,752,29.1\nS150,2026-04-05T08,31.4,57,1005,3.18,628,28.8\nS150,2026-04-05T09,29.8,70,1005,2.42,458,27.7\nS150,2026-04-09T00,25.1,96,1010,1.3,55,25.1\nS150,2026-04-09T01,26.3,91,1011,1.28,163,27.5\nS150,2026-04-09T02,27.7,86,1012,0.82,434,28.8\nS150,2026-04-09T03,28.5,83,1012,1.07,601,28.1\nS150,2026-04-09T04,29.4,80,1012,0.95,755,31.2\nS150,2026-04-09T05,30.3,76,1010,0.45,826,28.9\nS150,2026-04-09T06,30.1,74,1010,2.18,858,28.1\nS150,2026-04-09T07,28.9,79,1009,2.52,788,27.5\nS150,2026-04-09T08,28.6,84,1008,1.74,573,27.7\nS150,2026-04-09T09,28.3,83,1008,1.87,359,27.7\nS150,2026-04-13T00,27.2,93,1009,1.57,66,27.7\nS150,2026-04-13T01,28.9,84,1010,2.53,266,28.8\nS150,2026-04-13T02,29.9,77,1010,3.23,519,29.3\nS150,2026-04-13T03,30.7,71,1010,3.37,719,29.3\nS150,2026-04-13T04,30.8,71,1010,2.72,668,30.3\nS150,2026-04-13T05,31.4,68,1009,2.09,862,30.7\nS150,2026-04-13T06,31.3,64,1008,2.93,934,30.7\nS150,2026-04-13T07,31.9,62,1006,2.35,859,30.5\nS150,2026-04-13T08,31,67,1006,2.86,685,28\nS150,2026-04-13T09,30.1,71,1006,2.49,450,28\nS150,2026-04-17T00,26.7,87,1008,1.95,63,27.7\nS150,2026-04-17T01,28.4,79,1009,1.27,259,29.2\nS150,2026-04-17T02,30.2,69,1010,2.66,521,29.8\nS150,2026-04-17T03,30.6,68,1010,3.32,692,30.3\nS150,2026-04-17T04,30.7,68,1010,3.18,846,29.3\nS150,2026-04-17T05,31.6,63,1009,3,885,28.5\nS150,2026-04-17T06,29.1,71,1008,4.11,871,25.5\nS150,2026-04-17T07,30.4,63,1007,3.49,815,28.9\nS150,2026-04-17T08,30.4,66,1006,1.75,681,28.5\nS150,2026-04-17T09,30.5,64,1005,1.22,460,28\nS150,2026-04-21T00,24.4,96,1008,0.81,55,25.6\nS150,2026-04-21T01,25.5,88,1009,2.03,138,28\nS150,2026-04-21T02,26.3,85,1009,0.97,233,29.5\nS150,2026-04-21T03,28.3,78,1009,1.04,459,32.1\nS150,2026-04-21T04,29.7,73,1009,1.16,643,26.9\nS150,2026-04-21T05,30,71,1008,1.47,556,25\nS150,2026-04-21T06,25.7,91,1008,0.14,450,26.8\nS150,2026-04-21T07,26.6,88,1006,1.5,233,25.9\nS150,2026-04-21T08,27.6,82,1007,0.81,548,25.3\nS150,2026-04-21T09,26.6,86,1006,0.73,206,24.3\nS150,2026-04-25T00,26.7,92,1008,1.82,67,28.4\nS150,2026-04-25T01,28.7,84,1009,1.25,283,30\nS150,2026-04-25T02,30.4,73,1009,2.02,509,29.7\nS150,2026-04-25T03,31.1,71,1009,2.59,704,31.3\nS150,2026-04-25T04,31.2,71,1009,3.03,781,31.2\nS150,2026-04-25T05,30.3,72,1008,2.3,746,32\nS150,2026-04-25T06,32.7,65,1007,2.12,907,32.6\nS150,2026-04-25T07,32.2,65,1006,2.75,818,30.7\nS150,2026-04-25T08,30.9,69,1005,3.65,644,30.5\nS150,2026-04-25T09,30,70,1006,2.45,451,28.2\nS150,2026-04-29T00,27.1,92,1008,1.38,62,27.5\nS150,2026-04-29T01,28.5,83,1009,2.38,269,29.1\nS150,2026-04-29T02,28.5,80,1010,2.22,366,29.7\nS150,2026-04-29T03,30,77,1009,2.07,623,31\nS150,2026-04-29T04,31,73,1008,2.56,782,31.5\nS150,2026-04-29T05,31.6,68,1008,2.92,912,31.6\nS150,2026-04-29T06,32,62,1007,3.03,876,31.3\nS150,2026-04-29T07,32,60,1006,2.8,823,30.9\nS150,2026-04-29T08,31.4,63,1005,2.65,639,29\nS150,2026-04-29T09,30.6,68,1005,1.53,386,28.3\nS150,2026-05-03T00,26.6,88,1007,0.78,47,27.3\nS150,2026-05-03T01,28.3,82,1008,1.55,258,31\nS150,2026-05-03T02,29.4,78,1009,1.14,448,30.2\nS150,2026-05-03T03,30.4,75,1009,0.91,627,31.9\nS150,2026-05-03T04,31.2,72,1009,0.35,702,30.9\nS150,2026-05-03T05,31,72,1008,1.15,806,32.9\nS150,2026-05-03T06,30.1,75,1007,2.12,669,26.1\nS150,2026-05-03T07,26.3,92,1007,1.52,460,24.9\nS150,2026-05-03T08,26.7,87,1006,1.57,209,24\nS150,2026-05-03T09,26.2,90,1005,1.57,170,24.8\nS150,2026-05-07T00,26,96,1007,0.47,53,25.6\nS150,2026-05-07T01,27.4,92,1008,1.15,182,28.9\nS150,2026-05-07T02,28.4,84,1008,1.68,343,29.2\nS150,2026-05-07T03,29.1,80,1008,1.98,511,29.7\nS150,2026-05-07T04,29.5,77,1008,2.84,759,30\nS150,2026-05-07T05,28.7,81,1007,2.7,721,30.1\nS150,2026-05-07T06,30.4,75,1006,1.89,720,30\nS150,2026-05-07T07,28,84,1005,2.44,580,29.9\nS150,2026-05-07T08,28,84,1004,1.28,364,29.1\nS150,2026-05-07T09,28.7,80,1004,1.86,331,28.5\nS150,2026-05-11T00,26.2,94,1008,0.94,62,27.7\nS150,2026-05-11T01,28.6,85,1009,0.4,252,30.7\nS150,2026-05-11T02,29.8,76,1009,0.35,450,30.6\nS150,2026-05-11T03,30.5,71,1009,1.9,673,30.8\nS150,2026-05-11T04,30.9,71,1009,1.8,793,29.7\nS150,2026-05-11T05,31.1,71,1008,2.28,879,28.7\nS150,2026-05-11T06,30.4,70,1007,0.89,756,31.7\nS150,2026-05-11T07,30.7,68,1006,1.94,674,30.8\nS150,2026-05-11T08,30.1,71,1005,1.52,547,28.6\nS150,2026-05-11T09,30.1,73,1004,1.16,450,27.9\nS150,2026-05-15T00,24.3,98,1008,1.64,40,26.1\nS150,2026-05-15T01,24.6,98,1008,1.68,48,25.4\nS150,2026-05-15T02,25.3,95,1009,0.47,89,24.7\nS150,2026-05-15T03,25,96,1010,1.86,154,24.6\nS150,2026-05-15T04,25.1,95,1009,1.14,119,24.9\nS150,2026-05-15T05,25.2,96,1008,0.7,46,25.2\nS150,2026-05-15T06,26.1,94,1007,3.62,186,25.5\nS150,2026-05-15T07,26.9,82,1006,3.59,299,27.1\nS150,2026-05-15T08,28.2,75,1005,2.93,568,27\nS150,2026-05-15T09,28.2,73,1005,2.95,449,26\nS150,2026-05-19T00,26.7,95,1008,0.49,66,27.2\nS150,2026-05-19T01,28.9,85,1008,0.51,245,30\nS150,2026-05-19T02,29.9,79,1008,0.71,366,30.5\nS150,2026-05-19T03,30.2,77,1008,0.97,351,29.7\nS150,2026-05-19T04,30.4,77,1008,1.12,400,31.8\nS150,2026-05-19T05,30.8,74,1007,1.24,532,30.3\nS150,2026-05-19T06,29.7,80,1006,2.26,743,31.2\nS150,2026-05-19T07,29.6,83,1006,1.2,617,30.5\nS150,2026-05-19T08,29.1,84,1005,1.24,503,29.7\nS150,2026-05-19T09,29.5,82,1004,0.97,411,29.2\nS150,2026-05-23T00,27.3,90,1010,1.17,61,27.4\nS150,2026-05-23T01,29.4,81,1011,1.3,221,30.1\nS150,2026-05-23T02,30.7,71,1011,1.52,469,29.8\nS150,2026-05-23T03,31,67,1011,2.08,569,29.5\nS150,2026-05-23T04,31.5,67,1010,1.85,771,29.2\nS150,2026-05-23T05,31.4,67,1010,2.14,832,32\nS150,2026-05-23T06,31,62,1009,1.65,691,27\nS150,2026-05-23T07,29.5,74,1008,2.61,545,25.7\nS150,2026-05-23T08,30.6,69,1008,1.39,609,26.9\nS150,2026-05-23T09,30.5,68,1008,0.59,364,27.5\nS150,2026-05-27T00,26.5,84,1011,1.61,58,24.8\nS150,2026-05-27T01,28.4,75,1011,1.39,245,29.3\nS150,2026-05-27T02,30.4,66,1011,0.81,455,29.4\nS150,2026-05-27T03,31.6,61,1011,2,617,29.5\nS150,2026-05-27T04,32.3,59,1011,1.93,775,30.9\nS150,2026-05-27T05,32.9,56,1010,2.44,858,30.6\nS150,2026-05-27T06,33,53,1009,3.67,810,30.1\nS150,2026-05-27T07,33,55,1008,3.93,761,29.7\nS150,2026-05-27T08,32.4,56,1008,3.24,600,29.3\nS150,2026-05-27T09,31,63,1008,2.56,393,28.6\nS150,2026-05-31T00,28.1,82,1009,2.77,61,27.4\nS150,2026-05-31T01,29.3,75,1009,2.19,236,29\nS150,2026-05-31T02,28.2,78,1010,1.28,433,30.5\nS150,2026-05-31T03,30,71,1010,0.93,548,29.6\nS150,2026-05-31T04,31.2,67,1009,1.93,728,30.9\nS150,2026-05-31T05,32,64,1009,2.4,840,30.6\nS150,2026-05-31T06,31.3,65,1008,2.59,847,30.1\nS150,2026-05-31T07,30.1,71,1008,1.45,591,27.7\nS150,2026-05-31T08,30.1,71,1007,1.93,579,27.3\nS150,2026-05-31T09,30.5,67,1007,2.64,413,27\nS150,2026-06-04T00,29.6,75,1008,3.2,59,28.6\nS150,2026-06-04T01,30,72,1009,3.57,200,28.6\nS150,2026-06-04T02,30.3,69,1010,3.81,364,29.6\nS150,2026-06-04T03,31.3,65,1009,4.25,490,30.1\nS150,2026-06-04T04,32.4,62,1008,4.55,749,29.8\nS150,2026-06-04T05,33.1,58,1008,4.43,835,30.2\nS150,2026-06-04T06,33.9,53,1007,4.75,838,31\nS150,2026-06-04T07,33.7,53,1006,4.78,711,30.6\nS150,2026-06-04T08,33.4,54,1006,3.68,631,29.6\nS150,2026-06-04T09,32.7,56,1006,2.38,395,28.3\nS150,2026-06-08T00,28.1,80,1010,2.39,43,27.1\nS150,2026-06-08T01,29,76,1011,2.62,135,28.3\nS150,2026-06-08T02,29.6,74,1011,3.05,291,29.7\nS150,2026-06-08T03,28.9,78,1011,2.83,265,29.4\nS150,2026-06-08T04,30.3,72,1010,2.14,542,31.4\nS150,2026-06-08T05,31,67,1009,2.57,678,30.2\nS150,2026-06-08T06,31.7,56,1009,3.43,685,30.7\nS150,2026-06-08T07,30.2,68,1008,1.97,547,29.5\nS150,2026-06-08T08,30.2,67,1008,2.92,481,28.9\nS150,2026-06-08T09,29.9,67,1008,3.4,331,26\nS150,2026-06-12T00,24.4,97,1012,1.7,31,25.6\nS150,2026-06-12T01,25.2,95,1013,1.81,182,29\nS150,2026-06-12T02,24.9,96,1014,3.42,169,28.5\nS150,2026-06-12T03,25.2,94,1014,2.87,286,25.1\nS150,2026-06-12T04,26.4,90,1014,2.56,432,22.7\nS150,2026-06-12T05,27.7,80,1013,2.48,408,22.7\nS150,2026-06-12T06,25.8,91,1013,1.22,804,26\nS150,2026-06-12T07,26.7,85,1012,1.3,176,26.3\nS150,2026-06-12T08,27.9,72,1010,1.4,335,25.6\nS150,2026-06-12T09,27.8,72,1010,1.95,174,24.9\nS150,2026-06-16T00,25.2,95,1011,1.48,32,25.9\nS150,2026-06-16T01,26.3,91,1011,1.24,139,27.1\nS150,2026-06-16T02,28,81,1011,1.7,350,27.9\nS150,2026-06-16T03,29.4,73,1011,2.24,537,29.6\nS150,2026-06-16T04,30.1,71,1011,2.69,604,29.4\nS150,2026-06-16T05,30.8,66,1010,2.93,723,29.1\nS150,2026-06-16T06,31.2,61,1010,3.67,758,29.4\nS150,2026-06-16T07,30.7,63,1009,3.83,558,29.4\nS150,2026-06-16T08,29.7,69,1008,3.83,327,27.9\nS150,2026-06-16T09,29.7,68,1008,3.62,383,27.4\nS150,2026-06-20T00,25.1,95,1011,1.83,46,25.3\nS150,2026-06-20T01,26.2,91,1011,0.3,127,29.9\nS150,2026-06-20T02,27.6,85,1012,2.06,308,30.8\nS150,2026-06-20T03,26.5,89,1012,2.37,408,25.5\nS150,2026-06-20T04,27.6,83,1011,1.61,434,28.3\nS150,2026-06-20T05,28.5,76,1011,2.29,553,29.2\nS150,2026-06-20T06,29.6,70,1009,2.52,702,29.5\nS150,2026-06-20T07,29.7,72,1008,2.26,701,28.9\nS150,2026-06-20T08,29.6,73,1008,1.98,613,27.4\nS150,2026-06-20T09,29.4,71,1007,1.91,440,26.9\nS150,2026-06-24T00,24.8,99,1010,0.16,47,23.9\nS150,2026-06-24T01,25.3,98,1010,1.11,68,26.6\nS150,2026-06-24T02,26.8,89,1010,0.25,219,26.3\nS150,2026-06-24T03,28.8,78,1010,0.65,462,30.5\nS150,2026-06-24T04,29.6,74,1010,1.74,649,27.9\nS150,2026-06-24T05,27.5,85,1009,2.29,754,29.1\nS150,2026-06-24T06,30,69,1008,3.15,600,25.3\nS150,2026-06-24T07,26.6,88,1008,1.6,535,27\nS150,2026-06-24T08,27.3,85,1008,1.08,319,27.9\nS150,2026-06-24T09,28.4,79,1007,1.42,399,28\nS150,2026-06-28T00,27.2,87,1008,1.68,48,26.3\nS150,2026-06-28T01,29.4,74,1009,2.06,210,28.8\nS150,2026-06-28T02,30.4,68,1009,2.53,420,29\nS150,2026-06-28T03,31,66,1010,2.65,571,29.8\nS150,2026-06-28T04,31.7,62,1009,2.49,672,29.5\nS150,2026-06-28T05,31.9,60,1008,2.84,618,29.9\nS150,2026-06-28T06,31.8,59,1008,3.24,506,30.1\nS150,2026-06-28T07,32.3,57,1007,3.37,664,29.6\nS150,2026-06-28T08,31.7,58,1006,4.12,452,29.5\nS150,2026-06-28T09,30.8,62,1006,4.1,411,28.7\nS150,2026-07-02T00,24.6,99,1009,0.51,39,24.8\nS150,2026-07-02T01,26,95,1010,0.63,112,25.7\nS150,2026-07-02T02,27.4,87,1010,0.85,268,28.1\nS150,2026-07-02T03,28.1,79,1010,1.96,386,27.3\nS150,2026-07-02T04,28.6,78,1009,2.15,551,27.5\nS150,2026-07-02T05,29,76,1009,2.86,707,27.5\nS150,2026-07-02T06,28.7,76,1008,2.59,777,28.6\nS150,2026-07-02T07,29,73,1008,2.46,538,28.1\nS150,2026-07-02T08,29,72,1007,2.11,497,28.6\nS150,2026-07-02T09,28.9,73,1007,1.66,375,27.5\nS150,2026-07-06T00,25.4,93,1010,1.08,42,25\nS150,2026-07-06T01,27.2,86,1011,0.29,196,27.3\nS150,2026-07-06T02,28.5,77,1011,2.17,288,29.5\nS150,2026-07-06T03,29.9,69,1011,2.69,547,29.7\nS150,2026-07-06T04,31,63,1010,2.65,731,28.2\nS150,2026-07-06T05,31.7,60,1010,2.76,801,29.8\nS150,2026-07-06T06,32.1,58,1009,2.66,691,28.4\nS150,2026-07-06T07,31.7,59,1009,2.63,574,30.5\nS150,2026-07-06T08,30.9,62,1008,3.33,612,27.6\nS150,2026-07-06T09,30.1,68,1008,0.85,412,25.8\nS150,2026-07-10T00,27.4,84,1010,2.37,42,25.6\nS150,2026-07-10T01,28.2,77,1011,2.49,214,27.7\nS150,2026-07-10T02,29.4,70,1011,2.08,384,29\nS150,2026-07-10T03,31,61,1011,3.19,600,28.1\nS150,2026-07-10T04,31,61,1010,3.45,703,30\nS150,2026-07-10T05,31.3,61,1009,3.12,804,29.6\nS150,2026-07-10T06,31.7,59,1009,3.2,826,28.9\nS150,2026-07-10T07,31.6,59,1008,3.1,773,28.8\nS150,2026-07-10T08,31.5,58,1008,3.01,659,29.4\nS150,2026-07-10T09,31.1,59,1007,3.1,493,28.1\nS150,2026-07-14T00,27.7,81,1009,3.34,37,26.7\nS150,2026-07-14T01,28.8,72,1010,4.25,192,27.8\nS150,2026-07-14T02,29.8,68,1010,4.59,419,27.8\nS150,2026-07-14T03,30.8,62,1010,4.54,592,27.9\nS150,2026-07-14T04,31.2,60,1010,4.79,655,28.7\nS150,2026-07-14T05,31.7,58,1009,4.57,751,28.9\nS150,2026-07-14T06,32.8,52,1008,4.81,785,29.8\nS150,2026-07-14T07,32.2,53,1008,4.71,739,28.8\nS150,2026-07-14T08,31.8,54,1008,4.26,561,28.6\nS150,2026-07-14T09,31.3,56,1007,4.27,412,27.7\nS150,2026-07-18T00,27.3,84,1010,1.84,41,26.1\nS150,2026-07-18T01,28.8,76,1011,1.71,204,28.1\nS150,2026-07-18T02,29.9,69,1011,2.59,389,28.7\nS150,2026-07-18T03,30.7,64,1011,2.5,531,29.5\nS150,2026-07-18T04,31.7,58,1010,2.86,693,30.5\nS150,2026-07-18T05,32,56,1010,2.99,810,29.9\nS150,2026-07-18T06,33.4,51,1009,3.51,836,29.8\nS150,2026-07-18T07,32.7,52,1007,3.39,721,29.2\nS150,2026-07-18T08,31.7,55,1007,3.65,616,29.3\nS150,2026-07-18T09,31.3,58,1007,2.41,362,25.8\nS150,2026-07-22T00,27.8,77,1010,2.28,41,26.8\nS150,2026-07-22T01,29.3,69,1011,2.05,195,28\nS150,2026-07-22T02,30.2,63,1012,2.67,433,28\nS150,2026-07-22T03,30.2,64,1012,1.79,553,29.2\nS150,2026-07-22T04,30.2,65,1011,2.01,566,24.4\nS150,2026-07-22T05,30.5,64,1011,2.36,716,24.7\nS150,2026-07-22T06,27.8,75,1011,3.76,548,25\nS150,2026-07-22T07,26.9,81,1010,3.86,455,25.9\nS150,2026-07-22T08,27.5,76,1009,2.47,441,27.8\nS150,2026-07-22T09,28,75,1009,2.1,428,26.9\nS150,2026-07-26T00,24.6,97,1008,2.12,38,25\nS150,2026-07-26T01,25.3,95,1009,2.13,116,24.4\nS150,2026-07-26T02,26,93,1009,1.63,231,26.6\nS150,2026-07-26T03,27.6,82,1009,2.76,424,27\nS150,2026-07-26T04,26.9,85,1009,3.37,601,26.2\nS150,2026-07-26T05,27.9,81,1008,3.02,648,25.5\nS150,2026-07-26T06,27.7,77,1008,4.09,493,27.3\nS150,2026-07-26T07,27.5,77,1007,3.61,382,26.1\nS150,2026-07-26T08,28.4,74,1007,3.15,572,28\nS150,2026-07-26T09,28.6,72,1007,2.51,327,27.5\nS151,2026-04-25T00,27.2,88,1003,1.71,74,25.9\nS151,2026-04-25T01,29.2,77,1004,1.42,289,28.2\nS151,2026-04-25T02,30.5,68,1005,2.5,511,30.8\nS151,2026-04-25T03,31,64,1005,2.7,640,30.5\nS151,2026-04-25T04,30.3,66,1005,2.97,704,30.8\nS151,2026-04-25T05,31.6,64,1004,2.08,835,32.2\nS151,2026-04-25T06,32.3,59,1003,3.27,916,33.2\nS151,2026-04-25T07,31.1,64,1002,4.42,797,32.4\nS151,2026-04-25T08,31.5,62,1001,3.42,651,32\nS151,2026-04-25T09,30.9,62,1002,3.29,508,31.2\nS151,2026-04-29T00,26.9,92,1003,1.61,53,26\nS151,2026-04-29T01,27.6,83,1005,1.91,270,28.3\nS151,2026-04-29T02,29.4,76,1005,2.04,407,29.4\nS151,2026-04-29T03,30.4,70,1005,2.63,647,31.1\nS151,2026-04-29T04,31,65,1004,2.37,753,31.8\nS151,2026-04-29T05,32.2,61,1003,2.21,924,32\nS151,2026-04-29T06,32.5,55,1003,2.23,870,32.9\nS151,2026-04-29T07,33.2,52,1001,1.98,851,32.4\nS151,2026-04-29T08,32.8,53,1001,1.98,660,31.5\nS151,2026-04-29T09,32,55,1000,2.5,482,29.1\nS151,2026-05-03T00,26,92,1003,2.02,58,25.6\nS151,2026-05-03T01,28.1,80,1004,1.46,248,28.1\nS151,2026-05-03T02,29.7,73,1004,1.56,469,31.3\nS151,2026-05-03T03,30.6,70,1005,1.48,594,31.6\nS151,2026-05-03T04,31.4,66,1004,1.49,707,32.3\nS151,2026-05-03T05,31.9,63,1004,1.83,773,28.7\nS151,2026-05-03T06,31.8,60,1003,1.65,628,26.5\nS151,2026-05-03T07,26.4,87,1002,3.93,419,25.9\nS151,2026-05-03T08,27,83,1002,0.55,214,26.4\nS151,2026-05-03T09,27.6,80,1001,1.88,263,26.5\nS151,2026-05-07T00,26.3,92,1002,0.43,57,25.5\nS151,2026-05-07T01,27.6,88,1003,0.57,180,27.7\nS151,2026-05-07T02,28.3,81,1004,1.82,306,29.2\nS151,2026-05-07T03,29.5,73,1003,1.67,538,28.8\nS151,2026-05-07T04,30.3,68,1003,1.87,721,30.8\nS151,2026-05-07T05,30.5,67,1002,2.21,709,31.5\nS151,2026-05-07T06,29.4,73,1002,0.96,636,32.1\nS151,2026-05-07T07,29.4,75,1001,2.1,484,31.9\nS151,2026-05-07T08,28.8,76,1000,1.92,333,32.1\nS151,2026-05-07T09,29,74,999,1.38,377,28.6\nS151,2026-05-11T00,26.4,91,1003,0.99,64,25.6\nS151,2026-05-11T01,28.7,78,1004,0.74,238,28.1\nS151,2026-05-11T02,30.4,69,1005,0.21,469,28.7\nS151,2026-05-11T03,31.3,62,1005,0.67,619,32.1\nS151,2026-05-11T04,32,59,1004,1.05,720,31.1\nS151,2026-05-11T05,32.5,56,1004,1.63,861,29.7\nS151,2026-05-11T06,29,74,1003,2.25,725,30.3\nS151,2026-05-11T07,31.4,62,1001,1.43,652,31.2\nS151,2026-05-11T08,31.3,63,1000,0.88,604,28.4\nS151,2026-05-11T09,30.4,66,1000,0.4,318,27.2\nS151,2026-05-15T00,25.6,96,1003,0.73,57,25.6\nS151,2026-05-15T01,25.2,98,1004,1.6,73,26.7\nS151,2026-05-15T02,25.4,97,1004,1.24,159,25.9\nS151,2026-05-15T03,25.5,97,1005,1.43,164,25.1\nS151,2026-05-15T04,24.9,97,1004,2.39,147,24.5\nS151,2026-05-15T05,25.1,98,1003,1.73,153,25.2\nS151,2026-05-15T06,25.8,91,1002,2.98,184,26.2\nS151,2026-05-15T07,27.3,81,1001,3.62,510,28.4\nS151,2026-05-15T08,28,76,1000,2.74,480,27.8\nS151,2026-05-15T09,28.4,73,1000,2.49,443,26.7\nS151,2026-05-19T00,26.5,91,1003,0.83,55,25.6\nS151,2026-05-19T01,28.3,84,1004,0.57,230,27.9\nS151,2026-05-19T02,29.7,75,1004,0.76,457,30.4\nS151,2026-05-19T03,30.2,74,1004,1.42,511,31\nS151,2026-05-19T04,30.1,74,1003,1.6,438,32.4\nS151,2026-05-19T05,30.3,73,1003,1.6,511,33.2\nS151,2026-05-19T06,31.1,70,1001,2.52,794,33.1\nS151,2026-05-19T07,29.8,83,1001,0.94,683,30.7\nS151,2026-05-19T08,29.6,81,1000,1.47,445,29.4\nS151,2026-05-19T09,30,79,1000,0.73,453,25.2\nS151,2026-05-23T00,27.7,91,1006,0.85,63,26\nS151,2026-05-23T01,29.3,78,1006,1.52,248,28.4\nS151,2026-05-23T02,29.9,74,1007,1.87,457,31\nS151,2026-05-23T03,30.3,72,1006,1.9,588,31.1\nS151,2026-05-23T04,30.3,71,1006,2.38,671,31.2\nS151,2026-05-23T05,27.9,81,1006,3.62,690,31.6\nS151,2026-05-23T06,27.9,83,1005,2.91,284,26\nS151,2026-05-23T07,29.4,77,1004,2.1,724,27.9\nS151,2026-05-23T08,29.8,74,1004,1.45,651,27.6\nS151,2026-05-23T09,29.5,73,1003,1.5,427,27.4\nS151,2026-05-27T00,26.5,89,1006,1.6,42,25.2\nS151,2026-05-27T01,27.9,84,1006,1.4,249,27.7\nS151,2026-05-27T02,29.4,74,1006,0.66,459,29.6\nS151,2026-05-27T03,30.4,69,1007,1.84,630,30.7\nS151,2026-05-27T04,31,65,1006,1.93,788,31.2\nS151,2026-05-27T05,30.8,67,1005,1.57,547,33\nS151,2026-05-27T06,31.9,61,1004,2.63,574,31\nS151,2026-05-27T07,31.3,63,1004,1.97,603,29.7\nS151,2026-05-27T08,31.9,56,1004,2.85,606,29.1\nS151,2026-05-27T09,30.3,65,1003,3.36,411,28.3\nS151,2026-05-31T00,28.2,82,1004,2.96,66,26.5\nS151,2026-05-31T01,28.9,77,1005,2.33,253,29.2\nS151,2026-05-31T02,28.8,80,1005,2.47,455,31\nS151,2026-05-31T03,28.5,82,1006,1.27,560,31.7\nS151,2026-05-31T04,30.2,72,1005,1.47,711,31.4\nS151,2026-05-31T05,31.3,67,1004,1.79,826,31.6\nS151,2026-05-31T06,30.1,73,1004,1.37,716,29.6\nS151,2026-05-31T07,29.7,77,1003,1.29,544,26.3\nS151,2026-05-31T08,28.5,84,1003,1.47,601,26.1\nS151,2026-05-31T09,29.2,77,1002,0.27,337,26.4\nS151,2026-06-04T00,28.3,79,1004,2.77,63,27.4\nS151,2026-06-04T01,29.1,78,1004,3.53,220,28.4\nS151,2026-06-04T02,29.5,74,1005,4.3,389,29.5\nS151,2026-06-04T03,30.1,71,1005,4.26,514,30.6\nS151,2026-06-04T04,31.2,67,1004,4.37,727,30.1\nS151,2026-06-04T05,31.7,66,1004,3.64,827,30.7\nS151,2026-06-04T06,31.8,63,1003,3.81,751,30.5\nS151,2026-06-04T07,32.1,61,1002,4.18,735,31.6\nS151,2026-06-04T08,32,58,1002,3.31,603,30.4\nS151,2026-06-04T09,31,64,1002,0.46,399,28.3\nS151,2026-06-08T00,27.1,93,1005,0.78,51,26.4\nS151,2026-06-08T01,28,87,1006,2.28,169,28.4\nS151,2026-06-08T02,27,91,1007,2.43,182,31.2\nS151,2026-06-08T03,27.3,92,1007,2.4,335,31.3\nS151,2026-06-08T04,29,82,1006,1.52,535,31.6\nS151,2026-06-08T05,30,74,1005,2.15,679,30.9\nS151,2026-06-08T06,31,61,1005,3.15,724,30.6\nS151,2026-06-08T07,27.6,83,1004,2,572,30.2\nS151,2026-06-08T08,28.2,79,1004,1.57,447,26.9\nS151,2026-06-08T09,28.4,76,1004,2.1,343,23.7\nS151,2026-06-12T00,24.8,97,1008,1.7,37,25.5\nS151,2026-06-12T01,24.6,96,1009,1.1,156,27.4\nS151,2026-06-12T02,24.6,96,1010,2.13,241,29.2\nS151,2026-06-12T03,24.7,96,1010,1.1,389,30.9\nS151,2026-06-12T04,25.8,91,1010,1.35,402,24.2\nS151,2026-06-12T05,28.1,76,1008,1.55,653,22.2\nS151,2026-06-12T06,27.3,81,1008,2.07,679,23.9\nS151,2026-06-12T07,27.1,80,1007,1.76,274,24.6\nS151,2026-06-12T08,27.5,73,1006,1.12,293,25.7\nS151,2026-06-12T09,27.9,70,1005,1.3,303,25.3\nS151,2026-06-16T00,25.1,96,1006,1.56,32,25.9\nS151,2026-06-16T01,25.9,95,1007,0.85,125,26.9\nS151,2026-06-16T02,27.3,85,1007,1.72,331,28.1\nS151,2026-06-16T03,28.9,76,1007,2.14,541,28.8\nS151,2026-06-16T04,29.5,73,1006,2.72,645,30.8\nS151,2026-06-16T05,29.8,72,1006,3.36,703,31.5\nS151,2026-06-16T06,30,66,1005,3.76,744,30.8\nS151,2026-06-16T07,29.5,69,1005,3.75,469,28.9\nS151,2026-06-16T08,29.5,67,1004,4.37,377,29.5\nS151,2026-06-16T09,29.2,70,1003,3.78,399,29.3\nS151,2026-06-20T00,26.9,90,1006,0.7,39,25.4\nS151,2026-06-20T01,27.3,85,1007,1.5,211,27.4\nS151,2026-06-20T02,28.6,79,1007,0.85,358,29.6\nS151,2026-06-20T03,27.9,79,1007,2.4,528,27.9\nS151,2026-06-20T04,27.3,83,1007,1.28,446,26.7\nS151,2026-06-20T05,29.1,75,1006,1.87,656,28.5\nS151,2026-06-20T06,30.2,64,1005,2.55,736,29.4\nS151,2026-06-20T07,30.4,64,1004,2.45,730,30.1\nS151,2026-06-20T08,30.4,63,1003,2.07,622,29.7\nS151,2026-06-20T09,30,63,1003,2.23,447,27.6\nS151,2026-06-24T00,24.5,99,1005,0.71,48,24.9\nS151,2026-06-24T01,25.1,99,1006,0.05,63,25\nS151,2026-06-24T02,26.2,94,1006,0.65,222,25.9\nS151,2026-06-24T03,28.4,80,1006,1.05,550,28.6\nS151,2026-06-24T04,29.5,73,1005,1.5,736,29.7\nS151,2026-06-24T05,28.4,80,1004,2.98,786,27.2\nS151,2026-06-24T06,29.5,74,1004,1.6,655,29.7\nS151,2026-06-24T07,27.6,83,1003,2.83,618,28.5\nS151,2026-06-24T08,26.8,87,1003,2.67,441,26.3\nS151,2026-06-24T09,27.3,84,1003,1.39,360,27.6\nS151,2026-06-28T00,26.2,97,1004,0.61,45,25.8\nS151,2026-06-28T01,27.9,88,1005,1.06,187,27.9\nS151,2026-06-28T02,29.5,73,1005,2.24,419,29.9\nS151,2026-06-28T03,30.1,69,1005,2.57,583,30.8\nS151,2026-06-28T04,30.3,69,1005,2.37,576,31.2\nS151,2026-06-28T05,30.7,66,1004,2.66,605,31.8\nS151,2026-06-28T06,30.9,64,1004,2.83,610,31\nS151,2026-06-28T07,31,63,1002,2.81,584,30.9\nS151,2026-06-28T08,30.8,62,1002,3.62,487,30.6\nS151,2026-06-28T09,30.4,63,1001,4.16,396,30\nS151,2026-07-02T00,24,98,1004,0.92,44,24.3\nS151,2026-07-02T01,25.1,96,1005,0.83,89,25.4\nS151,2026-07-02T02,27.1,85,1005,1.35,328,26.5\nS151,2026-07-02T03,28.6,76,1005,2.11,506,28.1\nS151,2026-07-02T04,29,73,1005,2.55,625,27.2\nS151,2026-07-02T05,29.6,71,1004,3.07,786,27.2\nS151,2026-07-02T06,29.1,72,1004,3.02,740,28.6\nS151,2026-07-02T07,29.4,70,1003,2.58,568,28.2\nS151,2026-07-02T08,29.5,67,1003,2.66,500,28.1\nS151,2026-07-02T09,29.1,69,1002,2.04,399,27.5\nS151,2026-07-06T00,25.2,92,1006,0.83,39,24.6\nS151,2026-07-06T01,26.5,88,1007,1.25,157,27\nS151,2026-07-06T02,26.9,85,1007,2.14,253,28.7\nS151,2026-07-06T03,28.6,77,1006,2.24,571,31.1\nS151,2026-07-06T04,29.5,72,1006,2.97,738,31.6\nS151,2026-07-06T05,29.9,69,1006,3.23,797,31\nS151,2026-07-06T06,30.6,66,1005,2.89,786,31.7\nS151,2026-07-06T07,29.6,70,1004,2.97,585,29.1\nS151,2026-07-06T08,29.7,70,1004,2.3,565,30\nS151,2026-07-06T09,29.1,71,1004,2.14,416,28.2\nS151,2026-07-10T00,27.3,82,1006,2.55,45,26.1\nS151,2026-07-10T01,28.6,75,1006,3.26,216,26.9\nS151,2026-07-10T02,27.6,79,1007,3.17,419,28.3\nS151,2026-07-10T03,28.6,72,1007,2.3,534,29.9\nS151,2026-07-10T04,30.2,65,1006,2.64,719,30.7\nS151,2026-07-10T05,30.7,61,1005,2.64,740,29\nS151,2026-07-10T06,31,60,1004,2.64,840,29.9\nS151,2026-07-10T07,31.1,59,1004,2.81,757,27.1\nS151,2026-07-10T08,31.3,58,1003,3.14,651,29.1\nS151,2026-07-10T09,30.7,59,1003,3.35,489,27.4\nS151,2026-07-14T00,26.8,85,1004,3.1,40,26.3\nS151,2026-07-14T01,27.5,80,1005,4.47,209,27\nS151,2026-07-14T02,28.1,77,1005,4.79,398,27.8\nS151,2026-07-14T03,29.5,69,1006,4.85,567,28.7\nS151,2026-07-14T04,30,66,1005,4.65,597,29.9\nS151,2026-07-14T05,30.4,64,1005,4.23,732,30.2\nS151,2026-07-14T06,31.4,58,1004,4.19,751,30.4\nS151,2026-07-14T07,31,60,1004,4.59,725,28\nS151,2026-07-14T08,30.5,60,1003,4.65,554,27.5\nS151,2026-07-14T09,30,62,1003,4.67,376,27.1\nS151,2026-07-18T00,27.1,87,1005,2.32,42,25.7\nS151,2026-07-18T01,28.3,78,1006,2.55,213,27.2\nS151,2026-07-18T02,29.2,71,1006,2.9,395,29.1\nS151,2026-07-18T03,29.6,69,1006,3.11,520,29.4\nS151,2026-07-18T04,30.5,63,1006,3.15,712,30.3\nS151,2026-07-18T05,31,60,1005,3.25,824,29.8\nS151,2026-07-18T06,32,55,1004,3.75,846,30.7\nS151,2026-07-18T07,31.7,55,1003,4.25,732,30.5\nS151,2026-07-18T08,31.7,55,1003,3.34,639,29.5\nS151,2026-07-18T09,28.8,69,1003,3.31,419,27.2\nS151,2026-07-22T00,27.7,77,1006,2.64,45,26\nS151,2026-07-22T01,29,69,1007,2.82,200,27.1\nS151,2026-07-22T02,29.8,65,1007,2.88,430,29.1\nS151,2026-07-22T03,30.2,64,1007,2.32,480,27.8\nS151,2026-07-22T04,30.2,66,1007,0.8,614,28.8\nS151,2026-07-22T05,29.6,67,1006,2,706,24.3\nS151,2026-07-22T06,27.3,77,1007,3.65,652,24.5\nS151,2026-07-22T07,27.8,75,1006,3.88,556,26.4\nS151,2026-07-22T08,28.1,71,1005,2.82,503,26.2\nS151,2026-07-22T09,28.5,70,1005,2.4,455,25.9\nS151,2026-07-26T00,24.2,97,1004,1.41,37,25.7\nS151,2026-07-26T01,25.1,96,1005,2.82,134,24.4\nS151,2026-07-26T02,25.6,95,1005,1.18,206,25.6\nS151,2026-07-26T03,26.7,87,1004,2.2,372,27.4\nS151,2026-07-26T04,28.2,76,1004,3.69,617,27.6\nS151,2026-07-26T05,27.2,86,1004,2.07,506,24.9\nS151,2026-07-26T06,26.1,91,1004,3.7,520,26.3\nS151,2026-07-26T07,27.8,77,1003,2.95,476,25.7\nS151,2026-07-26T08,28.9,69,1002,3.15,506,28.1\nS151,2026-07-26T09,28.4,73,1002,2.8,427,28.6\nS153,2026-04-01T00,25.2,95,1008,1.38,51,25.3\nS153,2026-04-01T01,27.7,84,1009,1.7,264,26.5\nS153,2026-04-01T02,29.5,71,1010,2.15,496,28\nS153,2026-04-01T03,31.1,64,1010,1.83,694,29.8\nS153,2026-04-01T04,32.5,59,1010,1.63,875,29.8\nS153,2026-04-01T05,33.2,56,1008,1.42,931,29.7\nS153,2026-04-01T06,33.3,53,1008,1.15,885,30.6\nS153,2026-04-01T07,33.7,52,1006,1.77,814,28\nS153,2026-04-01T08,32,55,1005,2.83,632,27.7\nS153,2026-04-01T09,28.6,73,1005,2.29,348,27.6\nS153,2026-04-05T00,25.7,92,1007,2.16,58,25.8\nS153,2026-04-05T01,27.9,83,1008,0.3,271,27.2\nS153,2026-04-05T02,29.5,73,1008,1.29,493,29.2\nS153,2026-04-05T03,30.5,66,1008,1.8,655,28.1\nS153,2026-04-05T04,31.1,67,1008,1.51,706,28.8\nS153,2026-04-05T05,31,67,1007,1.73,647,30.3\nS153,2026-04-05T06,33.3,56,1006,2.49,629,28.9\nS153,2026-04-05T07,31.1,66,1006,1.94,694,29.6\nS153,2026-04-05T08,31.5,63,1005,1.04,604,29.3\nS153,2026-04-05T09,29.6,70,1004,1.42,422,27.5\nS153,2026-04-09T00,24.2,99,1009,2.08,52,25\nS153,2026-04-09T01,25.6,95,1010,0.96,172,26.3\nS153,2026-04-09T02,28.4,80,1011,0.67,455,29.1\nS153,2026-04-09T03,29.5,75,1011,0.4,592,29.1\nS153,2026-04-09T04,30.5,71,1011,0.81,736,29\nS153,2026-04-09T05,31.6,66,1009,0.65,826,29.6\nS153,2026-04-09T06,31.6,66,1009,1.39,894,28.5\nS153,2026-04-09T07,31.2,69,1008,1.84,800,28.1\nS153,2026-04-09T08,28.8,81,1007,1.84,468,28.1\nS153,2026-04-13T00,26.3,96,1009,1.48,65,26.6\nS153,2026-04-13T01,28.8,85,1009,1.73,268,28\nS153,2026-04-13T02,30.5,74,1009,2.69,520,29.1\nS153,2026-04-13T03,31.5,68,1010,2.91,721,31.3\nS153,2026-04-13T04,30.9,68,1009,2.31,713,31.4\nS153,2026-04-13T05,32.2,65,1008,2.04,821,31.2\nS153,2026-04-13T06,31.9,61,1007,2.68,911,32.6\nS153,2026-04-13T07,32.2,62,1006,2.07,842,29.3\nS153,2026-04-13T08,31.4,63,1006,2.31,637,28.3\nS153,2026-04-13T09,29.8,71,1006,1.65,396,27.9\nS153,2026-04-17T00,26.2,87,1008,1.86,62,26.5\nS153,2026-04-17T01,28.2,80,1008,1.1,256,28.1\nS153,2026-04-17T02,30.4,69,1009,1.85,524,29.8\nS153,2026-04-17T03,31.4,65,1009,2.98,707,29.4\nS153,2026-04-17T04,31,68,1009,3.16,857,30.3\nS153,2026-04-17T05,32,64,1008,2.2,843,31\nS153,2026-04-17T06,29.4,75,1008,3.4,775,27.3\nS153,2026-04-17T07,30.7,66,1006,3.18,738,30.2\nS153,2026-04-17T08,30.1,66,1006,2.33,652,28.2\nS153,2026-04-17T09,30.4,66,1004,1.77,407,27.6\nS153,2026-04-21T00,24.2,95,1007,0.18,60,25.6\nS153,2026-04-21T01,25.6,90,1008,0.96,127,26.5\nS153,2026-04-21T02,26.7,86,1009,1.17,278,28.1\nS153,2026-04-21T03,28.5,77,1009,0.83,470,30\nS153,2026-04-21T04,30,72,1008,1.3,677,26.8\nS153,2026-04-21T05,30.8,69,1007,1.32,681,26.1\nS153,2026-04-21T06,25.4,93,1007,1.53,386,27.7\nS153,2026-04-21T07,25.6,95,1006,1.41,122,27\nS153,2026-04-21T08,26.4,91,1006,0.67,340,24.2\nS153,2026-04-21T09,26,91,1006,0.86,195,23.9\nS153,2026-04-25T00,25.8,95,1007,1.54,69,26.4\nS153,2026-04-25T01,28.5,83,1008,0.97,282,28.9\nS153,2026-04-25T02,30.4,73,1009,1.96,514,31.1\nS153,2026-04-25T03,31.6,68,1008,2.2,718,30.7\nS153,2026-04-25T04,32.1,67,1008,2.44,806,30.8\nS153,2026-04-25T05,29.7,75,1008,1.47,733,33\nS153,2026-04-25T06,32.6,66,1006,2.14,844,32.4\nS153,2026-04-25T07,33,63,1005,2.32,826,31.9\nS153,2026-04-25T08,30.4,73,1004,3.06,617,32.1\nS153,2026-04-25T09,30.9,70,1005,1.56,466,27.9\nS153,2026-04-29T00,26.4,94,1007,1.2,62,26.4\nS153,2026-04-29T01,28.7,84,1008,1.76,270,29.1\nS153,2026-04-29T02,28.5,81,1009,1.61,363,30.6\nS153,2026-04-29T03,30.4,75,1009,1.79,602,31.7\nS153,2026-04-29T04,31.6,70,1008,1.79,752,32.1\nS153,2026-04-29T05,32.5,64,1007,1.87,888,31.8\nS153,2026-04-29T06,33,57,1006,1.65,829,28.9\nS153,2026-04-29T07,32.9,57,1005,1.56,840,30.8\nS153,2026-04-29T08,31.2,62,1005,2.02,616,27.6\nS153,2026-04-29T09,30.5,65,1004,0.32,340,27.3\nS153,2026-05-03T00,25.8,95,1006,0.92,46,25.8\nS153,2026-05-03T01,27.9,87,1008,1.56,259,28.9\nS153,2026-05-03T02,29.4,80,1008,0.82,472,31\nS153,2026-05-03T03,30.6,75,1008,0.62,636,31.2\nS153,2026-05-03T04,31.3,73,1008,0.94,712,31.6\nS153,2026-05-03T05,31.9,69,1007,1.25,791,31.6\nS153,2026-05-03T06,31.7,68,1006,1.05,655,28.3\nS153,2026-05-03T07,27.6,84,1006,4.36,522,24.6\nS153,2026-05-03T08,25.7,92,1006,1.19,167,23.8\nS153,2026-05-03T09,25,95,1005,1.53,111,24.3\nS153,2026-05-07T00,25.3,94,1006,0.81,56,25.5\nS153,2026-05-07T01,26.9,92,1007,0.72,195,27.7\nS153,2026-05-07T02,28.8,83,1007,1.36,366,29.4\nS153,2026-05-07T03,29.5,80,1007,1.84,479,30.7\nS153,2026-05-07T04,30.3,75,1007,2.11,678,30.3\nS153,2026-05-07T05,29.9,74,1006,2.5,722,30.8\nS153,2026-05-07T06,29.7,78,1005,0.11,618,31.4\nS153,2026-05-07T07,29.4,76,1004,2.42,565,31.5\nS153,2026-05-07T08,28.2,81,1004,2.3,378,31.4\nS153,2026-05-07T09,28.7,79,1003,1.69,262,28.5\nS153,2026-05-11T00,25.8,96,1007,0.85,64,26.4\nS153,2026-05-11T01,28.6,83,1008,0.35,260,28.4\nS153,2026-05-11T02,30.1,74,1008,0.52,455,30.5\nS153,2026-05-11T03,31.1,69,1008,1.78,672,27.7\nS153,2026-05-11T04,31.4,70,1008,1.59,785,26\nS153,2026-05-11T05,31.9,68,1007,1.62,883,27.8\nS153,2026-05-11T06,30.6,69,1006,0.74,679,30.6\nS153,2026-05-11T07,29.9,72,1005,1.76,589,31.5\nS153,2026-05-11T08,30,71,1004,1.36,472,28.5\nS153,2026-05-11T09,30.3,71,1004,0.65,404,27.9\nS153,2026-05-15T00,24.2,99,1007,0.14,31,26.1\nS153,2026-05-15T01,24.5,97,1008,0.45,64,25.2\nS153,2026-05-15T02,25.1,98,1008,0.56,104,25\nS153,2026-05-15T03,24.8,97,1009,1.96,199,25\nS153,2026-05-15T04,24.9,96,1008,0.67,152,25.1\nS153,2026-05-15T05,24.7,97,1007,0.89,49,25.5\nS153,2026-05-15T06,25.9,95,1006,3.08,146,25.4\nS153,2026-05-15T07,26.4,88,1005,3.05,267,27.4\nS153,2026-05-15T08,27.9,77,1004,2.64,499,27.2\nS153,2026-05-15T09,28.2,75,1004,2.69,472,25.9\nS153,2026-05-19T00,25.4,97,1007,0.35,58,25.6\nS153,2026-05-19T01,28.3,85,1008,0.35,234,27.9\nS153,2026-05-19T02,29.8,79,1008,0.51,398,29.8\nS153,2026-05-19T03,30.3,77,1007,0.71,380,30.3\nS153,2026-05-19T04,30.9,73,1007,0.61,409,30.1\nS153,2026-05-19T05,31.5,69,1006,0.65,496,31.6\nS153,2026-05-19T06,29.8,80,1005,2.52,742,31.7\nS153,2026-05-19T07,28,90,1005,1.2,557,30\nS153,2026-05-19T08,28,87,1004,0.41,449,29.4\nS153,2026-05-19T09,29.1,83,1004,0.46,371,28.4\nS153,2026-05-23T00,26,97,1009,1.21,59,26.6\nS153,2026-05-23T01,28.9,86,1010,0.91,218,28.6\nS153,2026-05-23T02,30.6,74,1010,1.17,464,30.2\nS153,2026-05-23T03,31.4,68,1010,1.52,568,28.2\nS153,2026-05-23T04,32.3,65,1010,0.93,751,30.4\nS153,2026-05-23T05,32.4,63,1009,1.03,839,30.6\nS153,2026-05-23T06,28.9,80,1008,2.69,582,27.8\nS153,2026-05-23T07,28.7,81,1008,2.2,542,24.5\nS153,2026-05-23T08,30.2,72,1007,0.96,636,26.1\nS153,2026-05-23T09,30.1,69,1007,1.01,400,27\nS153,2026-05-27T00,25.9,91,1010,1.53,61,24.3\nS153,2026-05-27T01,28.1,82,1010,1.14,243,25.9\nS153,2026-05-27T02,30,72,1010,0.9,445,29.1\nS153,2026-05-27T03,31.5,64,1010,1.2,593,30.5\nS153,2026-05-27T04,32.5,59,1010,1.45,726,30.8\nS153,2026-05-27T05,32.6,55,1009,2.23,780,30.8\nS153,2026-05-27T06,32.9,54,1008,3.15,715,31.2\nS153,2026-05-27T07,32.7,55,1008,2.93,722,28.8\nS153,2026-05-27T08,31.9,58,1007,2.7,573,28.3\nS153,2026-05-27T09,31.2,61,1007,2.38,395,27.9\nS153,2026-05-31T00,27.4,90,1008,1.99,62,26.5\nS153,2026-05-31T01,28.6,83,1009,0.8,239,28.3\nS153,2026-05-31T02,27.7,85,1009,1.36,406,28.8\nS153,2026-05-31T03,29.9,73,1009,1.34,561,29.7\nS153,2026-05-31T04,31.5,67,1008,1.95,721,30.6\nS153,2026-05-31T05,32.1,66,1008,2.45,831,31.2\nS153,2026-05-31T06,30.9,69,1007,2.42,845,30\nS153,2026-05-31T07,28.6,81,1007,1.1,605,27.7\nS153,2026-05-31T08,30.1,73,1006,1.75,575,27.2\nS153,2026-05-31T09,29.9,72,1006,2.29,379,27.4\nS153,2026-06-04T00,28.6,84,1007,2.2,60,27.4\nS153,2026-06-04T01,29.4,77,1008,3.04,224,28.8\nS153,2026-06-04T02,29,80,1009,3.74,353,29.7\nS153,2026-06-04T03,30.7,70,1008,3.96,505,29.7\nS153,2026-06-04T04,32,65,1008,4.03,749,29.3\nS153,2026-06-04T05,32.6,64,1007,4.03,830,30.7\nS153,2026-06-04T06,33,59,1006,4.17,814,30.8\nS153,2026-06-04T07,33.1,57,1006,3.95,729,30.5\nS153,2026-06-04T08,32.8,58,1005,2.93,594,30.2\nS153,2026-06-04T09,31.8,61,1006,2.29,394,28\nS153,2026-06-08T00,26.8,93,1009,1.78,47,26.7\nS153,2026-06-08T01,27.9,86,1010,2.08,152,27.8\nS153,2026-06-08T02,29,80,1010,2.51,314,29.4\nS153,2026-06-08T03,28.2,84,1010,2.79,313,31.8\nS153,2026-06-08T04,29.1,80,1009,2.2,435,31\nS153,2026-06-08T05,30,75,1008,2.74,688,31.1\nS153,2026-06-08T06,30.7,64,1009,3.15,670,30.7\nS153,2026-06-08T07,30,68,1007,2.85,636,30.4\nS153,2026-06-08T08,28.1,81,1008,2.52,463,28.6\nS153,2026-06-08T09,28.7,80,1008,2.06,336,26.6\nS153,2026-06-12T00,23.8,99,1012,1.23,41,25.8\nS153,2026-06-12T01,25.2,96,1013,0.36,167,27.5\nS153,2026-06-12T02,24.9,96,1014,2.63,194,29.2\nS153,2026-06-12T03,25.2,95,1013,2.46,262,24.8\nS153,2026-06-12T04,26.5,89,1013,2.06,467,22.7\nS153,2026-06-12T05,28.5,77,1012,2.82,543,23.2\nS153,2026-06-12T06,25.8,93,1012,1.51,801,25.4\nS153,2026-06-12T07,26.5,89,1011,1.79,174,25.7\nS153,2026-06-12T08,27.6,74,1009,1.77,262,25.3\nS153,2026-06-12T09,27.6,75,1009,2.07,142,25.2\nS153,2026-06-16T00,24.5,96,1010,1.26,37,26.1\nS153,2026-06-16T01,25.6,96,1010,0.56,137,27.1\nS153,2026-06-16T02,27.5,89,1011,1.39,358,28.4\nS153,2026-06-16T03,29.5,75,1010,2.02,538,29.3\nS153,2026-06-16T04,30.6,67,1010,2.51,629,30.3\nS153,2026-06-16T05,31,65,1009,2.93,707,29\nS153,2026-06-16T06,30.9,61,1009,3.15,762,29.8\nS153,2026-06-16T07,30.8,62,1008,3.23,509,30.1\nS153,2026-06-16T08,29.7,68,1007,3.62,286,29.3\nS153,2026-06-16T09,29.7,69,1007,3.23,376,29.1\nS153,2026-06-20T00,24.4,99,1010,0.89,43,25.6\nS153,2026-06-20T01,25.7,96,1011,0.57,149,26.9\nS153,2026-06-20T02,26.9,85,1011,2.2,317,28.5\nS153,2026-06-20T03,25.9,91,1011,1.52,360,26.1\nS153,2026-06-20T04,27.3,84,1011,1.7,409,28.1\nS153,2026-06-20T05,28.6,79,1010,1.48,515,27.1\nS153,2026-06-20T06,30,69,1009,2.33,684,30.2\nS153,2026-06-20T07,30.2,69,1008,2.17,713,28.6\nS153,2026-06-20T08,30.1,70,1007,1.77,610,27.5\nS153,2026-06-20T09,29.7,72,1006,1.65,432,27.3\nS153,2026-06-24T00,24.6,98,1009,0.21,45,23.1\nS153,2026-06-24T01,25.1,98,1009,1.16,77,24.9\nS153,2026-06-24T02,26.5,91,1009,0.78,213,26.9\nS153,2026-06-24T03,28.9,79,1009,0.65,462,30.3\nS153,2026-06-24T04,30.1,72,1009,1.87,639,28.8\nS153,2026-06-24T05,27.4,84,1008,2.98,756,29.7\nS153,2026-06-24T06,29.4,78,1007,2.66,595,26.3\nS153,2026-06-24T07,26.4,89,1007,2.46,556,24.9\nS153,2026-06-24T08,26.9,89,1007,0.82,302,26.8\nS153,2026-06-24T09,27.2,88,1007,1.62,350,26.2\nS153,2026-06-28T00,25.6,96,1008,1.28,47,26.2\nS153,2026-06-28T01,28.4,85,1008,1.12,204,27.6\nS153,2026-06-28T02,30.2,71,1008,2.12,419,28.9\nS153,2026-06-28T03,31,68,1009,2.49,570,29.3\nS153,2026-06-28T04,31.3,67,1008,2.33,612,29.7\nS153,2026-06-28T05,31.7,65,1008,2.74,678,29.6\nS153,2026-06-28T06,31.2,65,1007,2.94,507,30.3\nS153,2026-06-28T07,31.9,61,1006,3.25,680,30.2\nS153,2026-06-28T08,31.5,61,1005,3.36,463,30.2\nS153,2026-06-28T09,30.7,65,1005,3.57,412,30\nS153,2026-07-02T00,24,100,1008,0.94,38,24.5\nS153,2026-07-02T01,25.1,97,1009,0.82,101,25.9\nS153,2026-07-02T02,26.9,89,1009,0.54,267,29.5\nS153,2026-07-02T03,28.4,79,1009,1.4,402,29\nS153,2026-07-02T04,29.3,76,1008,1.77,567,27.6\nS153,2026-07-02T05,30,73,1008,2.26,684,27\nS153,2026-07-02T06,28.9,77,1008,2.11,788,28.5\nS153,2026-07-02T07,29.3,73,1007,2.29,473,28.8\nS153,2026-07-02T08,29.3,70,1007,2.24,404,28.2\nS153,2026-07-02T09,29.3,69,1006,1.92,332,28.9\nS153,2026-07-06T00,24.5,99,1010,0.68,39,24.4\nS153,2026-07-06T01,26.7,91,1010,0.49,185,26\nS153,2026-07-06T02,28.2,82,1010,1.39,293,29.1\nS153,2026-07-06T03,29.5,73,1010,2.47,513,28.5\nS153,2026-07-06T04,30.8,67,1009,2.54,708,29.2\nS153,2026-07-06T05,31.3,64,1009,2.77,779,29.4\nS153,2026-07-06T06,30.3,70,1008,2.7,695,29.5\nS153,2026-07-06T07,30.6,70,1008,0.67,558,30.8\nS153,2026-07-06T08,30.6,67,1007,2.3,625,29.6\nS153,2026-07-06T09,27.7,85,1008,0.95,409,27.8\nS153,2026-07-10T00,26.2,91,1010,1.57,43,25.4\nS153,2026-07-10T01,26.7,84,1010,1.71,207,27.5\nS153,2026-07-10T02,28.2,81,1011,1.32,403,27.4\nS153,2026-07-10T03,30.5,68,1010,2.2,604,28.1\nS153,2026-07-10T04,31,65,1010,2.97,695,29.9\nS153,2026-07-10T05,31.3,64,1009,2.85,796,29.7\nS153,2026-07-10T06,31.6,62,1008,2.84,816,28.2\nS153,2026-07-10T07,31.5,61,1008,2.69,766,28.3\nS153,2026-07-10T08,31.4,61,1007,2.74,661,29.8\nS153,2026-07-10T09,30.8,62,1007,2.86,493,27.7\nS153,2026-07-14T00,26.8,86,1008,2.14,37,26.1\nS153,2026-07-14T01,28.2,78,1009,3.22,192,27.2\nS153,2026-07-14T02,29.4,71,1009,3.99,418,28.1\nS153,2026-07-14T03,30.4,67,1009,4.13,599,29.4\nS153,2026-07-14T04,30.8,65,1009,4.32,649,28.7\nS153,2026-07-14T05,31.3,63,1008,4.14,765,28.5\nS153,2026-07-14T06,32.1,57,1008,4.19,750,29.3\nS153,2026-07-14T07,31.8,58,1007,4.25,713,28.5\nS153,2026-07-14T08,31.1,59,1007,3.83,497,28.5\nS153,2026-07-14T09,30.6,61,1006,3.74,397,27.9\nS153,2026-07-18T00,25.8,95,1009,1.24,41,26.1\nS153,2026-07-18T01,27.9,88,1010,0.82,200,27.6\nS153,2026-07-18T02,29.5,75,1010,2.26,404,28.5\nS153,2026-07-18T03,30.3,70,1010,2.48,552,29.4\nS153,2026-07-18T04,31.1,65,1009,2.58,671,31.1\nS153,2026-07-18T05,31.6,62,1009,2.44,804,30.7\nS153,2026-07-18T06,30.9,61,1008,3.05,843,29.5\nS153,2026-07-18T07,31.2,63,1007,2.98,701,28.5\nS153,2026-07-18T08,31.1,61,1007,2.98,579,28.8\nS153,2026-07-18T09,29.3,74,1007,0.14,334,27.5\nS153,2026-07-22T00,26.8,85,1010,1.92,42,26\nS153,2026-07-22T01,28.5,78,1011,1.37,202,27.6\nS153,2026-07-22T02,29.9,69,1011,2.11,438,29.9\nS153,2026-07-22T03,27.7,81,1011,1,492,27.1\nS153,2026-07-22T04,28.3,81,1010,1.07,468,23.5\nS153,2026-07-22T05,29.5,76,1010,1.2,671,24.3\nS153,2026-07-22T06,27.1,84,1010,2.77,587,24.7\nS153,2026-07-22T07,26.8,82,1010,3.79,460,25.3\nS153,2026-07-22T08,27.4,79,1008,2.48,424,27.2\nS153,2026-07-22T09,28,75,1008,1.82,430,27.5\nS153,2026-07-26T00,24.3,99,1008,2.05,38,25.5\nS153,2026-07-26T01,24.8,96,1008,2.6,112,24.9\nS153,2026-07-26T02,25.5,94,1008,0.68,218,26\nS153,2026-07-26T03,26.7,91,1008,1.92,334,26.5\nS153,2026-07-26T04,28.2,78,1008,3.12,611,25\nS153,2026-07-26T05,27.4,84,1008,2.97,600,25.5\nS153,2026-07-26T06,29,71,1007,4.4,467,27.2\nS153,2026-07-26T07,27.3,79,1006,3.8,397,25.9\nS153,2026-07-26T08,29,71,1006,3.15,575,27.3\nS153,2026-07-26T09,28.3,74,1006,2.48,298,28.6\nS180,2026-04-25T00,25.9,95,1008,1.54,69,26.3\nS180,2026-04-25T01,28.6,83,1009,0.97,282,28.5\nS180,2026-04-25T02,30.4,73,1010,1.96,514,30.1\nS180,2026-04-25T03,31.6,68,1010,2.2,718,30.5\nS180,2026-04-25T04,32.1,67,1009,2.44,806,31.4\nS180,2026-04-25T05,29.7,75,1009,1.47,733,32.3\nS180,2026-04-25T06,32.6,66,1007,2.14,844,32.5\nS180,2026-04-25T07,33,63,1006,2.32,826,31.9\nS180,2026-04-25T08,30.4,73,1006,3.06,617,31.4\nS180,2026-04-25T09,30.9,70,1006,1.56,466,27.7\nS180,2026-04-29T00,26.4,94,1008,1.2,62,26.2\nS180,2026-04-29T01,28.7,84,1009,1.76,270,29\nS180,2026-04-29T02,28.5,81,1010,1.61,363,30.1\nS180,2026-04-29T03,30.4,75,1010,1.79,602,31.1\nS180,2026-04-29T04,31.6,70,1009,1.79,752,31.8\nS180,2026-04-29T05,32.5,64,1008,1.87,888,31.5\nS180,2026-04-29T06,33.1,57,1007,1.65,829,30\nS180,2026-04-29T07,32.9,57,1006,1.56,840,31\nS180,2026-04-29T08,31.3,62,1006,2.02,616,27.6\nS180,2026-04-29T09,30.6,66,1006,0.32,340,26.8\nS180,2026-05-03T00,25.8,95,1008,0.92,46,25.4\nS180,2026-05-03T01,28,87,1009,1.56,259,28.9\nS180,2026-05-03T02,29.4,80,1009,0.82,472,30.7\nS180,2026-05-03T03,30.6,75,1010,0.62,636,31.1\nS180,2026-05-03T04,31.3,73,1009,0.94,712,31.6\nS180,2026-05-03T05,31.9,69,1008,1.25,791,32.4\nS180,2026-05-03T06,31.7,68,1008,1.05,655,28.4\nS180,2026-05-03T07,27.6,85,1007,4.36,522,24.7\nS180,2026-05-03T08,25.7,92,1007,1.19,167,23.9\nS180,2026-05-03T09,25,95,1006,1.53,111,24.2\nS180,2026-05-07T00,25.3,94,1008,0.81,56,25.1\nS180,2026-05-07T01,27,92,1008,0.72,195,27.9\nS180,2026-05-07T02,28.8,83,1008,1.36,366,29\nS180,2026-05-07T03,29.5,80,1008,1.84,479,31.2\nS180,2026-05-07T04,30.4,75,1008,2.11,678,31.1\nS180,2026-05-07T05,30,74,1008,2.5,722,30.9\nS180,2026-05-07T06,29.7,78,1007,0.11,618,31.6\nS180,2026-05-07T07,29.4,76,1006,2.42,565,30.9\nS180,2026-05-07T08,28.2,81,1005,2.3,378,31\nS180,2026-05-07T09,28.7,79,1004,1.69,262,28.5\nS180,2026-05-11T00,25.8,96,1008,0.85,64,26\nS180,2026-05-11T01,28.7,83,1010,0.35,260,29.7\nS180,2026-05-11T02,30.1,74,1010,0.52,455,30.4\nS180,2026-05-11T03,31.1,69,1010,1.78,672,30\nS180,2026-05-11T04,31.5,70,1009,1.59,785,26\nS180,2026-05-11T05,31.9,68,1008,1.62,883,28.2\nS180,2026-05-11T06,30.6,69,1008,0.74,679,31\nS180,2026-05-11T07,30,72,1007,1.76,589,30.7\nS180,2026-05-11T08,30.1,71,1005,1.36,472,29.3\nS180,2026-05-11T09,30.4,71,1005,0.65,404,28\nS180,2026-05-15T00,24.3,99,1008,0.14,31,25.7\nS180,2026-05-15T01,24.6,97,1009,0.45,64,25\nS180,2026-05-15T02,25.1,98,1010,0.56,104,25\nS180,2026-05-15T03,24.9,97,1010,1.96,199,24.8\nS180,2026-05-15T04,24.9,96,1010,0.67,152,25\nS180,2026-05-15T05,24.7,97,1008,0.89,49,25.4\nS180,2026-05-15T06,26,95,1008,3.08,146,25.1\nS180,2026-05-15T07,26.4,88,1006,3.05,267,27.1\nS180,2026-05-15T08,27.9,77,1006,2.64,499,26.3\nS180,2026-05-15T09,28.2,75,1005,2.69,472,25.7\nS180,2026-05-19T00,25.4,97,1008,0.35,58,25.5\nS180,2026-05-19T01,28.3,85,1009,0.35,234,28.8\nS180,2026-05-19T02,29.8,79,1009,0.51,398,31.5\nS180,2026-05-19T03,30.3,77,1009,0.71,380,30.7\nS180,2026-05-19T04,30.9,73,1008,0.61,409,31.8\nS180,2026-05-19T05,31.5,69,1007,0.65,496,29\nS180,2026-05-19T06,29.9,80,1006,2.52,742,30.2\nS180,2026-05-19T07,28,90,1006,1.2,557,28.9\nS180,2026-05-19T08,28.1,87,1006,0.41,449,31.7\nS180,2026-05-19T09,29.2,83,1005,0.46,371,29.2\nS180,2026-05-23T00,26,97,1011,1.21,59,26.5\nS180,2026-05-23T01,28.9,86,1011,0.91,218,29.9\nS180,2026-05-23T02,30.6,74,1012,1.17,464,29.4\nS180,2026-05-23T03,31.5,68,1011,1.52,568,26.5\nS180,2026-05-23T04,32.4,65,1011,0.93,751,32.1\nS180,2026-05-23T05,32.5,63,1010,1.03,839,30.4\nS180,2026-05-23T06,29,80,1010,2.69,582,28.1\nS180,2026-05-23T07,28.7,81,1009,2.2,542,24.5\nS180,2026-05-23T08,30.3,72,1009,0.96,636,25.7\nS180,2026-05-23T09,30.2,69,1008,1.01,400,26.1\nS180,2026-05-27T00,26,91,1011,1.53,61,24\nS180,2026-05-27T01,28.1,82,1011,1.14,243,27.2\nS180,2026-05-27T02,30,72,1011,0.9,445,29.5\nS180,2026-05-27T03,31.6,64,1012,1.2,593,30.6\nS180,2026-05-27T04,32.6,59,1011,1.45,726,31.4\nS180,2026-05-27T05,32.6,55,1010,2.23,780,29.7\nS180,2026-05-27T06,32.9,54,1010,3.15,715,30.8\nS180,2026-05-27T07,32.8,55,1009,2.93,722,31.5\nS180,2026-05-27T08,32,59,1008,2.7,573,28.8\nS180,2026-05-27T09,31.2,61,1008,2.38,395,28.6\nS180,2026-05-31T00,27.5,90,1009,1.99,62,26.7\nS180,2026-05-31T01,28.7,83,1010,0.8,239,29.8\nS180,2026-05-31T02,27.7,85,1010,1.36,406,30.3\nS180,2026-05-31T03,30,73,1010,1.34,561,31.4\nS180,2026-05-31T04,31.6,67,1010,1.95,721,30.8\nS180,2026-05-31T05,32.2,66,1009,2.45,831,31.6\nS180,2026-05-31T06,31,69,1008,2.42,845,29.6\nS180,2026-05-31T07,28.6,81,1008,1.1,605,27.5\nS180,2026-05-31T08,30.1,73,1008,1.75,575,27.1\nS180,2026-05-31T09,30,72,1007,2.29,379,27.2\nS180,2026-06-04T00,28.6,84,1009,2.2,60,27.5\nS180,2026-06-04T01,29.5,77,1009,3.04,224,29.7\nS180,2026-06-04T02,29,80,1010,3.74,353,30\nS180,2026-06-04T03,30.8,70,1010,3.96,505,30.9\nS180,2026-06-04T04,32.1,65,1009,4.03,749,29.7\nS180,2026-06-04T05,32.6,64,1008,4.03,830,30.3\nS180,2026-06-04T06,33.1,59,1008,4.17,814,29.7\nS180,2026-06-04T07,33.1,57,1007,3.95,729,31.7\nS180,2026-06-04T08,32.8,58,1007,2.93,594,29.1\nS180,2026-06-04T09,31.8,61,1007,2.29,394,27.8\nS180,2026-06-08T00,26.8,93,1011,1.78,47,26.5\nS180,2026-06-08T01,28,86,1012,2.08,152,28\nS180,2026-06-08T02,29.1,80,1012,2.51,314,29.8\nS180,2026-06-08T03,28.2,84,1012,2.79,313,31.1\nS180,2026-06-08T04,29.2,80,1011,2.2,435,31.7\nS180,2026-06-08T05,30.1,75,1010,2.74,688,29.3\nS180,2026-06-08T06,30.8,64,1010,3.15,670,31\nS180,2026-06-08T07,30.1,68,1009,2.85,636,30.4\nS180,2026-06-08T08,28.2,81,1009,2.52,463,29\nS180,2026-06-08T09,28.7,80,1009,2.06,336,26.9\nS180,2026-06-12T00,23.9,99,1013,1.23,41,25.9\nS180,2026-06-12T01,25.2,96,1014,0.36,167,27.3\nS180,2026-06-12T02,24.9,96,1015,2.63,194,29.3\nS180,2026-06-12T03,25.3,95,1015,2.46,262,24.2\nS180,2026-06-12T04,26.6,89,1014,2.06,467,23.1\nS180,2026-06-12T05,28.5,77,1013,2.82,543,23.2\nS180,2026-06-12T06,25.9,93,1013,1.51,801,25.4\nS180,2026-06-12T07,26.5,89,1012,1.79,174,25.7\nS180,2026-06-12T08,27.7,74,1011,1.77,262,25.1\nS180,2026-06-12T09,27.6,75,1010,2.07,142,24.9\nS180,2026-06-16T00,24.5,96,1012,1.26,37,26.2\nS180,2026-06-16T01,25.7,96,1012,0.56,137,26.8\nS180,2026-06-16T02,27.5,89,1012,1.39,358,28.9\nS180,2026-06-16T03,29.6,75,1012,2.02,538,29.6\nS180,2026-06-16T04,30.7,67,1011,2.51,629,31.2\nS180,2026-06-16T05,31.1,65,1010,2.93,707,29.4\nS180,2026-06-16T06,31,61,1010,3.15,762,30\nS180,2026-06-16T07,30.9,62,1009,3.23,509,29.3\nS180,2026-06-16T08,29.8,68,1009,3.62,286,29.7\nS180,2026-06-16T09,29.7,69,1008,3.23,376,28.4\nS180,2026-06-20T00,24.5,99,1011,0.89,43,25.8\nS180,2026-06-20T01,25.7,96,1012,0.57,149,28.1\nS180,2026-06-20T02,26.9,85,1012,2.2,317,30.4\nS180,2026-06-20T03,26,91,1012,1.52,360,28.7\nS180,2026-06-20T04,27.3,84,1012,1.7,409,26.8\nS180,2026-06-20T05,28.6,79,1011,1.48,515,26.1\nS180,2026-06-20T06,30,69,1010,2.33,684,29.5\nS180,2026-06-20T07,30.2,69,1009,2.17,713,28.9\nS180,2026-06-20T08,30.1,70,1008,1.77,610,27.7\nS180,2026-06-20T09,29.8,72,1008,1.65,432,27\nS180,2026-06-24T00,24.6,98,1010,0.21,45,23\nS180,2026-06-24T01,25.2,98,1011,1.16,77,24.8\nS180,2026-06-24T02,26.6,91,1011,0.78,213,28.7\nS180,2026-06-24T03,28.9,79,1011,0.65,462,28.2\nS180,2026-06-24T04,30.2,72,1010,1.87,639,29.3\nS180,2026-06-24T05,27.4,84,1010,2.98,756,28.1\nS180,2026-06-24T06,29.5,78,1009,2.66,595,26.4\nS180,2026-06-24T07,26.5,89,1009,2.46,556,25.2\nS180,2026-06-24T08,27,89,1008,0.82,302,26.4\nS180,2026-06-24T09,27.3,88,1008,1.62,350,26.6\nS180,2026-06-28T00,25.7,96,1009,1.28,47,26.1\nS180,2026-06-28T01,28.4,85,1010,1.12,204,28.7\nS180,2026-06-28T02,30.2,71,1010,2.12,419,29.2\nS180,2026-06-28T03,31,68,1010,2.49,570,31.2\nS180,2026-06-28T04,31.4,67,1010,2.33,612,30.4\nS180,2026-06-28T05,31.7,65,1009,2.74,678,30.5\nS180,2026-06-28T06,31.3,65,1008,2.94,507,30.7\nS180,2026-06-28T07,31.9,61,1007,3.25,680,31.2\nS180,2026-06-28T08,31.5,61,1006,3.36,463,30.5\nS180,2026-06-28T09,30.7,65,1006,3.57,412,29.3\nS180,2026-07-02T00,24.1,100,1009,0.94,38,23.9\nS180,2026-07-02T01,25.1,97,1010,0.82,101,25.9\nS180,2026-07-02T02,26.9,89,1010,0.54,267,29\nS180,2026-07-02T03,28.4,79,1010,1.4,402,27.9\nS180,2026-07-02T04,29.3,76,1010,1.77,567,27\nS180,2026-07-02T05,30.1,73,1009,2.26,684,27.9\nS180,2026-07-02T06,28.9,77,1009,2.11,788,28.9\nS180,2026-07-02T07,29.3,73,1008,2.29,473,29.5\nS180,2026-07-02T08,29.4,70,1008,2.24,404,29\nS180,2026-07-02T09,29.3,69,1008,1.92,332,28.2\nS180,2026-07-06T00,24.6,99,1011,0.68,39,24.1\nS180,2026-07-06T01,26.7,91,1012,0.49,185,26.1\nS180,2026-07-06T02,28.2,82,1011,1.39,293,30\nS180,2026-07-06T03,29.5,73,1011,2.47,513,28.9\nS180,2026-07-06T04,30.9,67,1011,2.54,708,30.6\nS180,2026-07-06T05,31.4,64,1010,2.77,779,30.9\nS180,2026-07-06T06,30.3,70,1010,2.7,695,30.8\nS180,2026-07-06T07,30.6,70,1009,0.67,558,31.4\nS180,2026-07-06T08,30.6,67,1009,2.3,625,29.1\nS180,2026-07-06T09,27.8,85,1009,0.95,409,28.1\nS180,2026-07-10T00,26.2,91,1011,1.57,43,25.4\nS180,2026-07-10T01,26.7,84,1012,1.71,207,27.5\nS180,2026-07-10T02,28.3,81,1012,1.32,403,26.6\nS180,2026-07-10T03,30.5,68,1012,2.2,604,27.4\nS180,2026-07-10T04,31.1,65,1011,2.97,695,29.9\nS180,2026-07-10T05,31.3,64,1010,2.85,796,30.4\nS180,2026-07-10T06,31.7,62,1009,2.84,816,28.4\nS180,2026-07-10T07,31.6,61,1009,2.69,766,29.5\nS180,2026-07-10T08,31.4,61,1008,2.74,661,29.7\nS180,2026-07-10T09,30.9,62,1008,2.86,493,27.8\nS180,2026-07-14T00,26.9,86,1010,2.14,37,26.1\nS180,2026-07-14T01,28.3,78,1010,3.22,192,27.4\nS180,2026-07-14T02,29.5,71,1010,3.99,418,29.2\nS180,2026-07-14T03,30.4,67,1010,4.13,599,29.7\nS180,2026-07-14T04,30.9,65,1010,4.32,649,30.5\nS180,2026-07-14T05,31.4,63,1010,4.14,765,29.7\nS180,2026-07-14T06,32.2,57,1009,4.19,750,30.8\nS180,2026-07-14T07,31.8,58,1008,4.25,713,28.9\nS180,2026-07-14T08,31.1,59,1008,3.83,497,28.1\nS180,2026-07-14T09,30.7,61,1008,3.74,397,27.8\nS180,2026-07-18T00,25.9,95,1010,1.24,41,26.1\nS180,2026-07-18T01,27.9,88,1011,0.82,200,28.2\nS180,2026-07-18T02,29.6,75,1011,2.26,404,29.3\nS180,2026-07-18T03,30.4,70,1011,2.48,552,29.4\nS180,2026-07-18T04,31.1,65,1011,2.58,671,30.4\nS180,2026-07-18T05,31.6,62,1010,2.44,804,31.1\nS180,2026-07-18T06,31,61,1009,3.05,843,29.9\nS180,2026-07-18T07,31.3,64,1008,2.98,701,29.8\nS180,2026-07-18T08,31.2,61,1008,2.98,579,29.5\nS180,2026-07-18T09,29.4,74,1008,0.14,334,27.8\nS180,2026-07-22T00,26.8,85,1011,1.92,42,26.1\nS180,2026-07-22T01,28.5,78,1012,1.37,202,28.2\nS180,2026-07-22T02,29.9,69,1012,2.11,438,30.1\nS180,2026-07-22T03,27.8,81,1012,1,492,26.1\nS180,2026-07-22T04,28.4,81,1012,1.07,468,23.1\nS180,2026-07-22T05,29.6,76,1011,1.2,671,24.5\nS180,2026-07-22T06,27.2,84,1012,2.77,587,24.3\nS180,2026-07-22T07,26.9,82,1011,3.79,460,25.1\nS180,2026-07-22T08,27.5,79,1010,2.48,424,28.5\nS180,2026-07-22T09,28.1,75,1010,1.82,430,27.4\nS180,2026-07-26T00,24.4,99,1009,2.05,38,25.2\nS180,2026-07-26T01,24.9,96,1010,2.6,112,25.6\nS180,2026-07-26T02,25.6,94,1010,0.68,218,25.7\nS180,2026-07-26T03,26.8,91,1010,1.92,334,26.3\nS180,2026-07-26T04,28.3,78,1009,3.12,611,24.7\nS180,2026-07-26T05,27.5,84,1009,2.97,600,25.6\nS180,2026-07-26T06,29.1,71,1009,4.4,467,27.2\nS180,2026-07-26T08,29.1,71,1008,3.15,575,26.2\nS180,2026-07-26T09,28.4,74,1007,2.48,298,26.9\nS184,2026-04-01T00,25.8,93,1009,1.46,53,25.2\nS184,2026-04-01T01,27.9,82,1010,1.98,265,27.6\nS184,2026-04-01T02,29.4,71,1010,2.19,503,28.5\nS184,2026-04-01T03,30.8,64,1010,2.19,705,31.5\nS184,2026-04-01T04,32,60,1010,2.16,888,30.9\nS184,2026-04-01T05,32.6,57,1009,2.25,937,32\nS184,2026-04-01T06,32.9,54,1008,2.3,912,30.8\nS184,2026-04-01T07,32.6,54,1007,3.08,822,31\nS184,2026-04-01T08,31.4,58,1006,3.02,685,29.2\nS184,2026-04-01T09,30.9,59,1005,2.12,456,29.3\nS184,2026-04-05T00,26.5,88,1007,1.74,57,26\nS184,2026-04-05T01,28.4,78,1008,0.21,268,27.9\nS184,2026-04-05T02,30.3,68,1008,0.75,506,28.7\nS184,2026-04-05T03,31.5,61,1009,1,664,29\nS184,2026-04-05T04,32.3,58,1008,1.56,775,28.8\nS184,2026-04-05T05,32.4,57,1007,1.66,602,31.7\nS184,2026-04-05T06,32.7,56,1006,2.88,683,30.4\nS184,2026-04-05T07,29.4,69,1006,1.38,685,28.8\nS184,2026-04-05T08,31.1,60,1005,2.04,578,28.7\nS184,2026-04-05T09,30.3,64,1005,1.02,423,27.1\nS184,2026-04-09T00,25,96,1010,1.79,52,25.6\nS184,2026-04-09T01,26,91,1011,1.42,169,26.7\nS184,2026-04-09T02,27.8,84,1012,1.03,430,28.6\nS184,2026-04-09T03,29.1,79,1012,0.96,595,29.1\nS184,2026-04-09T04,30.1,74,1011,0.55,718,30.3\nS184,2026-04-09T05,31.3,69,1010,0.38,813,29.3\nS184,2026-04-09T06,31.2,68,1009,1.15,865,28.3\nS184,2026-04-09T07,28.3,78,1009,2.44,748,28\nS184,2026-04-09T08,28.3,79,1008,1.03,401,28.3\nS184,2026-04-09T09,28.7,78,1007,1.35,344,28.5\nS184,2026-04-13T00,27.1,94,1009,1.19,68,26.5\nS184,2026-04-13T01,28.7,85,1010,2,264,27.5\nS184,2026-04-13T02,30,76,1010,2.6,500,28.8\nS184,2026-04-13T03,30.7,72,1010,3.18,704,29.7\nS184,2026-04-13T04,30.8,69,1010,2.39,736,30.1\nS184,2026-04-13T05,31.4,68,1008,2.55,900,30.8\nS184,2026-04-13T06,31.1,64,1007,3.19,894,32.5\nS184,2026-04-13T07,31.4,65,1006,2.7,824,30.7\nS184,2026-04-13T08,30.6,70,1006,2.26,682,28.3\nS184,2026-04-13T09,30.3,68,1006,2.33,420,28.4\nS184,2026-04-17T00,27.5,82,1008,1.37,65,26.4\nS184,2026-04-17T01,28.7,77,1009,1.18,275,26.6\nS184,2026-04-17T02,30.2,71,1009,1.84,513,28.4\nS184,2026-04-17T03,30.7,70,1009,2.72,697,30.9\nS184,2026-04-17T04,31.1,65,1009,2.84,850,31.1\nS184,2026-04-17T05,30.9,69,1008,2.06,844,32.1\nS184,2026-04-17T06,29.5,72,1008,3.1,827,31.4\nS184,2026-04-17T07,29.9,71,1007,2.42,795,29.5\nS184,2026-04-17T08,30,71,1006,1,682,29\nS184,2026-04-17T09,30.3,67,1005,1.08,431,28.1\nS184,2026-04-21T00,24.2,96,1008,0.49,55,26\nS184,2026-04-21T01,25.8,89,1008,0.65,162,27.1\nS184,2026-04-21T02,27.3,81,1009,0.35,349,28.5\nS184,2026-04-21T03,29.4,73,1009,1.03,556,28.2\nS184,2026-04-21T04,30.8,68,1008,0.71,774,26.6\nS184,2026-04-21T05,31.3,66,1008,0.49,818,27.3\nS184,2026-04-21T06,25.7,89,1008,1.55,601,25.3\nS184,2026-04-21T07,26.8,86,1006,1.66,294,24.2\nS184,2026-04-21T08,27.9,83,1006,0.6,485,24.7\nS184,2026-04-21T09,25.7,86,1006,2,138,24.3\nS184,2026-04-25T00,26.9,91,1008,1.55,72,26.3\nS184,2026-04-25T01,29,81,1008,1.15,287,26.9\nS184,2026-04-25T02,30.5,72,1009,2.19,518,28.1\nS184,2026-04-25T03,31.1,70,1009,2.5,690,30.8\nS184,2026-04-25T04,30.8,70,1008,3.09,772,31.2\nS184,2026-04-25T05,31,69,1008,2.18,771,31.9\nS184,2026-04-25T06,32.7,63,1006,3,944,33\nS184,2026-04-25T07,32,64,1006,3.29,786,32.4\nS184,2026-04-25T08,31,68,1005,3.18,644,31.7\nS184,2026-04-25T09,30.3,67,1006,3.06,504,30.8\nS184,2026-04-29T00,26.9,93,1008,1.2,56,26.8\nS184,2026-04-29T01,27.6,81,1009,2.33,271,27.8\nS184,2026-04-29T02,28.8,80,1009,1.62,380,29.4\nS184,2026-04-29T03,30.4,76,1009,1.99,627,31.6\nS184,2026-04-29T04,31.2,71,1008,2.6,764,31.9\nS184,2026-04-29T05,31.9,65,1007,2.55,923,32.1\nS184,2026-04-29T06,32.5,57,1007,2.49,854,32.3\nS184,2026-04-29T07,32.6,56,1006,2.12,841,32.9\nS184,2026-04-29T08,31.9,58,1005,1.7,651,32\nS184,2026-04-29T09,31.4,60,1004,1.5,436,29\nS184,2026-05-03T00,26.2,91,1007,1.34,50,26.2\nS184,2026-05-03T01,28.1,85,1008,1.07,246,27.7\nS184,2026-05-03T02,29.6,78,1008,1.39,452,28.6\nS184,2026-05-03T03,30.7,74,1009,1.12,609,31.7\nS184,2026-05-03T04,31.6,71,1008,1.14,730,32.2\nS184,2026-05-03T05,32.1,70,1007,1.1,809,29\nS184,2026-05-03T06,31.9,67,1007,1.65,666,27.4\nS184,2026-05-03T07,27.3,81,1006,1.84,519,26\nS184,2026-05-03T08,27.3,83,1006,0.4,272,25.5\nS184,2026-05-03T09,27.4,83,1005,1.38,224,25.8\nS184,2026-05-07T00,25.8,98,1007,0.92,53,25.9\nS184,2026-05-07T01,27.4,92,1008,0.89,185,27.4\nS184,2026-05-07T02,28.4,84,1008,1.42,346,28.8\nS184,2026-05-07T03,29.2,80,1007,1.57,511,30.5\nS184,2026-05-07T04,30.1,76,1007,1.91,750,30.2\nS184,2026-05-07T05,29.6,76,1007,2.25,753,31.3\nS184,2026-05-07T06,29.9,75,1006,1.36,623,30.8\nS184,2026-05-07T07,29,78,1005,1.97,576,30.1\nS184,2026-05-07T08,28.9,78,1004,1.39,352,32.3\nS184,2026-05-07T09,29,78,1003,1.57,361,28.4\nS184,2026-05-11T00,25.8,97,1008,0.57,64,26.3\nS184,2026-05-11T01,28.5,84,1009,0.45,250,27.1\nS184,2026-05-11T02,30.1,73,1009,0.28,459,28.4\nS184,2026-05-11T03,31.2,65,1009,1.02,668,28.8\nS184,2026-05-11T04,31.8,65,1008,1.34,771,29.4\nS184,2026-05-11T05,31.9,66,1008,1.9,857,26.7\nS184,2026-05-11T06,29.9,72,1007,0.5,687,30.5\nS184,2026-05-11T07,31,69,1006,1.75,664,32.7\nS184,2026-05-11T08,30.7,70,1004,1.22,582,26.7\nS184,2026-05-11T09,30.3,72,1004,0.65,390,28\nS184,2026-05-15T00,24.6,100,1007,1.5,46,25.9\nS184,2026-05-15T01,24.7,100,1008,1.59,68,26.8\nS184,2026-05-15T02,25.1,97,1009,0.61,119,25\nS184,2026-05-15T03,25.1,97,1009,1.98,197,24.4\nS184,2026-05-15T04,25,97,1009,1.44,141,24.3\nS184,2026-05-15T05,24.9,97,1008,1.06,83,25.1\nS184,2026-05-15T06,25.9,94,1007,2.51,192,25.6\nS184,2026-05-15T07,27.4,83,1005,2.97,462,27\nS184,2026-05-15T08,28.2,77,1005,2.27,507,27.5\nS184,2026-05-15T09,28.6,74,1004,2.37,457,26.6\nS184,2026-05-19T00,25.9,96,1008,0.51,61,25.7\nS184,2026-05-19T01,28.5,85,1008,0.35,239,26.5\nS184,2026-05-19T02,29.9,78,1008,0.73,431,29.3\nS184,2026-05-19T03,30.2,77,1008,1.1,434,31\nS184,2026-05-19T04,30.4,76,1007,1.1,412,31.3\nS184,2026-05-19T05,30.8,75,1007,1.13,493,33.1\nS184,2026-05-19T06,29.8,81,1006,1.94,762,32.4\nS184,2026-05-19T07,29.4,85,1005,0.79,619,31.7\nS184,2026-05-19T08,29.4,85,1004,0.88,483,28.4\nS184,2026-05-19T09,29.7,83,1004,0.22,432,26.5\nS184,2026-05-23T00,26.9,95,1010,0.78,61,27.1\nS184,2026-05-23T01,29.2,82,1010,1.23,231,27.8\nS184,2026-05-23T02,30.3,74,1011,1.46,466,28.6\nS184,2026-05-23T03,30.9,71,1011,1.56,589,28.1\nS184,2026-05-23T04,30.5,72,1010,2.05,725,32.1\nS184,2026-05-23T05,30.8,70,1009,2.27,798,26\nS184,2026-05-23T06,29.1,78,1009,2.67,510,25.2\nS184,2026-05-23T07,29.7,76,1008,1.69,612,26.8\nS184,2026-05-23T08,30.6,70,1008,1.27,618,26.9\nS184,2026-05-23T09,29.8,73,1007,1.15,415,27.6\nS184,2026-05-27T00,26,91,1010,1.38,54,25.6\nS184,2026-05-27T01,27.9,84,1010,1.03,253,27.2\nS184,2026-05-27T02,29.8,74,1011,0.7,460,28.1\nS184,2026-05-27T03,31,68,1011,1.76,626,30.2\nS184,2026-05-27T04,32,63,1010,1.61,793,31.1\nS184,2026-05-27T05,32.6,58,1009,1.76,765,30.3\nS184,2026-05-27T06,32.5,58,1009,3.19,707,29.6\nS184,2026-05-27T07,32.4,56,1008,2.65,698,29.1\nS184,2026-05-27T08,31.4,60,1008,2.86,597,29\nS184,2026-05-27T09,30.7,66,1007,2.33,403,28.2\nS184,2026-05-31T00,27.9,84,1008,2.4,64,26.6\nS184,2026-05-31T01,29.2,78,1009,1.77,249,27.9\nS184,2026-05-31T02,27.8,82,1010,2.16,449,28.9\nS184,2026-05-31T03,29.6,76,1010,1.25,557,30.2\nS184,2026-05-31T04,31.2,69,1009,1.37,724,30.7\nS184,2026-05-31T05,32.1,65,1008,1.9,836,30.9\nS184,2026-05-31T06,31,70,1008,1.86,798,30.2\nS184,2026-05-31T07,29.1,77,1007,2.19,603,27.2\nS184,2026-05-31T08,30.2,72,1007,1.96,597,26.6\nS184,2026-05-31T09,30.1,72,1006,1.3,391,26.7\nS184,2026-06-04T00,28,84,1008,2.26,63,27.4\nS184,2026-06-04T01,29.3,80,1008,2.75,218,27.5\nS184,2026-06-04T02,29.5,77,1009,3.25,390,28.1\nS184,2026-06-04T03,30.6,71,1009,3.31,506,30.2\nS184,2026-06-04T04,31.8,66,1008,3.59,747,29.5\nS184,2026-06-04T05,32.4,65,1008,3.41,827,32.3\nS184,2026-06-04T06,32.6,61,1007,3.77,813,31.7\nS184,2026-06-04T07,32.8,58,1006,4.14,726,30.8\nS184,2026-06-04T08,31.7,60,1006,3.15,632,29.8\nS184,2026-06-04T09,31.8,62,1006,1.1,417,28.2\nS184,2026-06-08T00,27,92,1010,1.46,47,27.2\nS184,2026-06-08T01,28.4,82,1010,2.1,149,28.4\nS184,2026-06-08T02,28.8,80,1011,2.26,230,28.8\nS184,2026-06-08T03,28.1,85,1011,2.11,290,30.4\nS184,2026-06-08T04,29.7,79,1010,1.52,527,31.5\nS184,2026-06-08T05,30.5,73,1009,1.74,681,29.5\nS184,2026-06-08T06,31,62,1009,3.16,688,29.2\nS184,2026-06-08T07,28.7,77,1008,1.25,594,31.2\nS184,2026-06-08T08,29.3,75,1008,1.5,452,28.2\nS184,2026-06-08T09,29,74,1008,2.03,333,24.3\nS184,2026-06-12T00,24.5,96,1012,1.57,34,26\nS184,2026-06-12T01,24.9,97,1013,0.73,160,27.7\nS184,2026-06-12T02,24.7,96,1014,2.84,219,29.8\nS184,2026-06-12T03,25.1,94,1014,2.12,343,31.1\nS184,2026-06-12T04,26.2,90,1014,1.52,414,22.9\nS184,2026-06-12T05,28.1,79,1013,1.87,578,22.6\nS184,2026-06-12T06,26.9,86,1012,1.35,750,25.5\nS184,2026-06-12T07,27.2,81,1011,1.18,223,24.5\nS184,2026-06-12T08,27.8,74,1010,0.85,307,25.2\nS184,2026-06-12T09,27.9,73,1010,1.71,221,24.8\nS184,2026-06-16T00,25.3,95,1010,1.07,36,26.1\nS184,2026-06-16T01,26.2,93,1011,0.39,144,26.8\nS184,2026-06-16T02,27.8,84,1011,1.32,356,27.7\nS184,2026-06-16T03,29.5,74,1011,1.96,544,28.4\nS184,2026-06-16T04,30.1,71,1010,2.51,617,29.9\nS184,2026-06-16T05,30.6,68,1010,2.84,726,30.9\nS184,2026-06-16T06,31,62,1009,3.21,766,30.2\nS184,2026-06-16T07,30.7,63,1009,3.23,512,30.1\nS184,2026-06-16T08,29.9,67,1008,3.47,359,29.1\nS184,2026-06-16T09,29.8,68,1007,3.08,405,27.8\nS184,2026-06-20T00,26,93,1010,1.59,44,25.7\nS184,2026-06-20T01,26.7,87,1011,0.71,172,26.7\nS184,2026-06-20T02,28.2,81,1011,1.21,335,29.3\nS184,2026-06-20T03,26.6,86,1012,2.19,488,24.9\nS184,2026-06-20T04,27.7,82,1011,1.32,411,26.5\nS184,2026-06-20T05,29.1,76,1010,2.03,607,29.8\nS184,2026-06-20T06,30.3,66,1009,2.45,722,30.2\nS184,2026-06-20T07,30.6,66,1008,2.17,731,29\nS184,2026-06-20T08,30.5,65,1007,2.03,622,29.6\nS184,2026-06-20T09,30.1,66,1007,2.1,442,27.5\nS184,2026-06-24T00,24.3,99,1009,0.92,47,24.6\nS184,2026-06-24T01,24.9,99,1010,0.45,62,25.5\nS184,2026-06-24T02,26.5,91,1010,0.3,225,26\nS184,2026-06-24T03,28.9,79,1010,0.83,519,28.2\nS184,2026-06-24T04,29.9,74,1009,1.52,705,28\nS184,2026-06-24T05,27,84,1009,2.47,739,28\nS184,2026-06-24T06,30.1,71,1008,2.18,649,29.8\nS184,2026-06-24T07,27,85,1008,2.62,562,27.6\nS184,2026-06-24T08,27,87,1007,1.7,364,27.1\nS184,2026-06-24T09,28,83,1007,1.12,380,28.3\nS184,2026-06-28T00,26.2,93,1008,0.74,48,27.1\nS184,2026-06-28T01,28.5,83,1009,0.99,201,27.5\nS184,2026-06-28T02,30,71,1009,2.04,425,27.9\nS184,2026-06-28T03,30.7,67,1009,2.44,581,30.7\nS184,2026-06-28T04,31.2,65,1009,2.04,596,30.1\nS184,2026-06-28T05,31.6,64,1008,2.39,633,30.9\nS184,2026-06-28T06,31.4,64,1008,2.44,540,30\nS184,2026-06-28T07,31.8,62,1007,2.62,654,30.9\nS184,2026-06-28T08,31.1,63,1006,3.27,444,30.3\nS184,2026-06-28T09,30.7,64,1005,3.35,417,29.1\nS184,2026-07-02T00,24,98,1008,0.65,41,24.6\nS184,2026-07-02T01,25.3,95,1009,0.27,108,25.2\nS184,2026-07-02T02,27.3,86,1009,0.81,311,26.8\nS184,2026-07-02T03,28.5,78,1010,1.82,491,27.3\nS184,2026-07-02T04,29.1,76,1009,2.07,594,27.4\nS184,2026-07-02T05,29.2,75,1008,2.56,721,27.5\nS184,2026-07-02T06,28.8,74,1008,2.4,767,28.1\nS184,2026-07-02T07,29.3,72,1008,2.62,501,28\nS184,2026-07-02T08,29.3,70,1007,2.35,504,29.1\nS184,2026-07-02T09,29.1,71,1007,1.83,386,27.7\nS184,2026-07-06T00,24.9,95,1010,0.64,41,25\nS184,2026-07-06T01,26.5,92,1011,0.32,180,26.1\nS184,2026-07-06T02,27.5,84,1011,2.17,270,27.3\nS184,2026-07-06T03,29.2,77,1011,2.12,544,29.6\nS184,2026-07-06T04,30.3,72,1010,2.61,745,29.4\nS184,2026-07-06T05,30.7,68,1010,2.68,791,30.2\nS184,2026-07-06T06,30.7,67,1009,2.02,739,30\nS184,2026-07-06T07,30.9,66,1008,1.98,535,30.1\nS184,2026-07-06T08,29.2,73,1008,2.17,609,29.2\nS184,2026-07-06T09,29.4,77,1008,1.05,415,27.7\nS184,2026-07-10T00,27.1,85,1010,1.82,45,25.9\nS184,2026-07-10T01,28.6,76,1011,2.47,223,27.3\nS184,2026-07-10T02,28.1,78,1011,1.73,403,28.6\nS184,2026-07-10T03,30,68,1011,2.03,573,30\nS184,2026-07-10T04,31,63,1010,2.6,712,29.2\nS184,2026-07-10T05,31.3,62,1009,2.55,793,31.2\nS184,2026-07-10T06,31.7,60,1008,3.01,844,29\nS184,2026-07-10T07,31.5,60,1008,3.09,764,28.7\nS184,2026-07-10T08,31.3,60,1007,3.11,663,29.8\nS184,2026-07-10T09,30.7,62,1007,2.93,497,27.5\nS184,2026-07-14T00,27,85,1009,2.48,41,26.3\nS184,2026-07-14T01,28,79,1009,3.39,207,26.6\nS184,2026-07-14T02,29.2,73,1010,3.78,417,27.1\nS184,2026-07-14T03,30.2,67,1010,3.72,592,28.7\nS184,2026-07-14T04,30.8,64,1009,3.68,641,30.5\nS184,2026-07-14T05,31.2,63,1009,3.43,742,30.6\nS184,2026-07-14T06,32,58,1008,3.77,768,29.3\nS184,2026-07-14T07,31.7,58,1008,3.8,729,27.6\nS184,2026-07-14T08,31.2,59,1007,3.44,550,26.8\nS184,2026-07-14T09,30.7,60,1007,3.44,414,27.4\nS184,2026-07-18T00,27,86,1010,1.75,42,25.9\nS184,2026-07-18T01,28.6,78,1010,1.9,212,27\nS184,2026-07-18T02,29.5,73,1010,2.53,394,27.4\nS184,2026-07-18T03,30.1,68,1010,2.61,542,30\nS184,2026-07-18T04,31,63,1010,2.66,710,28.5\nS184,2026-07-18T05,31.6,60,1009,2.55,831,29.4\nS184,2026-07-18T06,32.4,58,1008,2.7,860,30.8\nS184,2026-07-18T07,32.3,56,1007,2.76,757,31.1\nS184,2026-07-18T08,31.7,56,1007,2.75,624,30.6\nS184,2026-07-18T09,30.8,61,1007,1.47,382,26.9\nS184,2026-07-22T00,27.4,80,1010,1.88,44,26.1\nS184,2026-07-22T01,28.8,74,1011,1.68,206,26.9\nS184,2026-07-22T02,29.5,66,1012,2.4,435,28.8\nS184,2026-07-22T03,30.2,66,1011,1.6,549,27.5\nS184,2026-07-22T04,30.1,68,1011,1.12,564,26.3\nS184,2026-07-22T05,30.5,67,1010,1.81,682,24.1\nS184,2026-07-22T06,27.6,78,1011,3.05,586,24.5\nS184,2026-07-22T07,27.7,73,1010,3.31,516,25.4\nS184,2026-07-22T08,27.9,76,1009,2.25,449,27.2\nS184,2026-07-22T09,28.3,74,1009,2.02,440,26.3\nS184,2026-07-26T00,24.4,97,1008,0.88,38,26.1\nS184,2026-07-26T01,25.4,95,1009,2.37,138,24.4\nS184,2026-07-26T02,25.8,93,1009,0.67,223,26.2\nS184,2026-07-26T03,27.2,86,1009,1.85,374,27.6\nS184,2026-07-26T04,28.4,78,1008,3.06,619,27.8\nS184,2026-07-26T05,27.8,84,1008,1.83,587,24.9\nS184,2026-07-26T06,27.3,79,1008,2.87,500,26.7\nS184,2026-07-26T07,27.9,75,1007,3.41,416,25.9\nS184,2026-07-26T08,28.1,74,1007,3.19,553,28.2\nS184,2026-07-26T09,28.2,76,1006,2.21,369,27.9\nS187,2026-04-01T00,25.7,94,1009,1.57,51,24\nS187,2026-04-01T01,27.7,83,1010,2.05,257,25.4\nS187,2026-04-01T02,29.3,72,1010,2.4,496,27.5\nS187,2026-04-01T03,30.6,65,1011,2.45,704,29.1\nS187,2026-04-01T04,31.6,62,1010,2.47,879,31.1\nS187,2026-04-01T05,32.4,59,1010,2.45,963,28.8\nS187,2026-04-01T06,32.5,56,1009,2.33,899,30.3\nS187,2026-04-01T07,32.5,55,1007,3.21,804,29.6\nS187,2026-04-01T08,31.5,58,1006,4.11,625,26.8\nS187,2026-04-01T09,29.5,66,1006,2.33,398,23.9\nS187,2026-04-05T00,26.8,86,1008,1.84,57,25.7\nS187,2026-04-05T01,28.6,76,1008,0.85,263,27.1\nS187,2026-04-05T02,30.4,65,1009,0.78,497,30.1\nS187,2026-04-05T03,31.2,61,1009,2.23,675,30.5\nS187,2026-04-05T04,31.4,63,1009,2.06,663,28.3\nS187,2026-04-05T05,32.1,60,1008,2.03,753,30.1\nS187,2026-04-05T06,32.9,54,1007,3.19,727,29.5\nS187,2026-04-05T07,32.1,56,1006,1.9,752,31.6\nS187,2026-04-05T08,31.4,57,1006,3.18,628,30.3\nS187,2026-04-05T09,29.8,70,1005,2.42,458,28.1\nS187,2026-04-09T00,25.1,96,1010,1.3,55,24.9\nS187,2026-04-09T01,26.3,91,1011,1.28,163,26.6\nS187,2026-04-09T02,27.7,86,1012,0.82,434,28.5\nS187,2026-04-09T03,28.5,83,1012,1.07,601,28.3\nS187,2026-04-09T04,29.4,80,1012,0.95,755,30.3\nS187,2026-04-09T05,30.3,76,1010,0.45,826,28.8\nS187,2026-04-09T06,30.1,74,1010,2.18,858,28.3\nS187,2026-04-09T07,28.9,79,1009,2.52,788,28.2\nS187,2026-04-09T08,28.6,84,1008,1.74,573,28.4\nS187,2026-04-09T09,28.3,83,1008,1.87,359,28.6\nS187,2026-04-13T00,27.2,93,1010,1.57,66,26.4\nS187,2026-04-13T01,28.9,84,1010,2.53,266,28\nS187,2026-04-13T02,29.9,77,1010,3.23,519,30.3\nS187,2026-04-13T03,30.7,71,1010,3.37,719,31.6\nS187,2026-04-13T04,30.8,71,1010,2.72,668,31.7\nS187,2026-04-13T05,31.4,68,1009,2.09,862,31.8\nS187,2026-04-13T06,31.3,64,1008,2.93,934,31.6\nS187,2026-04-13T07,31.9,62,1007,2.35,859,33.2\nS187,2026-04-13T08,31,67,1006,2.86,685,28.9\nS187,2026-04-13T09,30.1,71,1006,2.49,450,28.8\nS187,2026-04-17T00,26.7,87,1009,1.95,63,26.2\nS187,2026-04-17T01,28.4,79,1009,1.27,259,27.6\nS187,2026-04-17T02,30.2,69,1010,2.66,521,29.4\nS187,2026-04-17T03,30.6,68,1010,3.32,692,29.5\nS187,2026-04-17T04,30.7,68,1010,3.18,846,31.5\nS187,2026-04-17T05,31.6,63,1009,3,885,29.9\nS187,2026-04-17T06,29.1,71,1009,4.11,871,26.3\nS187,2026-04-17T07,30.4,63,1008,3.49,815,30.3\nS187,2026-04-17T08,30.4,66,1007,1.75,681,29\nS187,2026-04-17T09,30.5,64,1005,1.22,460,28.2\nS187,2026-04-21T00,24.4,96,1008,0.81,55,25.3\nS187,2026-04-21T01,25.5,88,1009,2.03,138,26.6\nS187,2026-04-21T02,26.3,85,1010,0.97,233,28.5\nS187,2026-04-21T03,28.3,78,1010,1.04,459,29.7\nS187,2026-04-21T04,29.7,73,1009,1.16,643,27.4\nS187,2026-04-21T05,30,71,1008,1.47,556,25.1\nS187,2026-04-21T06,25.7,91,1008,0.14,450,26.8\nS187,2026-04-21T07,26.6,88,1007,1.5,233,26.2\nS187,2026-04-21T08,27.6,82,1007,0.81,548,24.9\nS187,2026-04-21T09,26.6,86,1006,0.73,206,24.2\nS187,2026-04-25T00,26.7,92,1008,1.82,67,26\nS187,2026-04-25T01,28.7,84,1009,1.25,283,27.7\nS187,2026-04-25T02,30.4,73,1010,2.02,509,29.9\nS187,2026-04-25T03,31.1,71,1010,2.59,704,31.2\nS187,2026-04-25T04,31.2,71,1009,3.03,781,32.1\nS187,2026-04-25T05,30.3,72,1009,2.3,746,32.8\nS187,2026-04-25T06,32.7,65,1007,2.12,907,31.8\nS187,2026-04-25T07,32.2,65,1006,2.75,818,31.7\nS187,2026-04-25T08,30.9,69,1005,3.65,644,31.4\nS187,2026-04-25T09,30,70,1006,2.45,451,28.6\nS187,2026-04-29T00,27.1,92,1008,1.38,62,26.4\nS187,2026-04-29T01,28.5,83,1009,2.38,269,28.6\nS187,2026-04-29T02,28.5,80,1010,2.22,366,29.5\nS187,2026-04-29T03,30,77,1010,2.07,623,31.1\nS187,2026-04-29T04,31,73,1009,2.56,782,32.5\nS187,2026-04-29T05,31.6,68,1008,2.92,912,32.9\nS187,2026-04-29T06,32,62,1007,3.03,876,31.5\nS187,2026-04-29T07,32,60,1006,2.8,823,32.7\nS187,2026-04-29T08,31.4,63,1006,2.65,639,30.2\nS187,2026-04-29T09,30.6,68,1005,1.53,386,28.7\nS187,2026-05-03T00,26.6,88,1007,0.78,47,25.8\nS187,2026-05-03T01,28.3,82,1008,1.55,258,27.7\nS187,2026-05-03T02,29.4,78,1009,1.14,448,30.8\nS187,2026-05-03T03,30.4,75,1009,0.91,627,30.6\nS187,2026-05-03T04,31.2,72,1009,0.35,702,30.5\nS187,2026-05-03T05,31,72,1008,1.15,806,32\nS187,2026-05-03T06,30.1,75,1008,2.12,669,26.6\nS187,2026-05-03T07,26.3,92,1007,1.52,460,24.2\nS187,2026-05-03T08,26.7,87,1006,1.57,209,23.7\nS187,2026-05-03T09,26.2,90,1006,1.57,170,24.4\nS187,2026-05-07T00,26,96,1007,0.47,53,25.2\nS187,2026-05-07T01,27.4,92,1008,1.15,182,27.7\nS187,2026-05-07T02,28.4,84,1008,1.68,343,29.3\nS187,2026-05-07T03,29.1,80,1008,1.98,511,30.3\nS187,2026-05-07T04,29.5,77,1008,2.84,759,31\nS187,2026-05-07T05,28.7,81,1007,2.7,721,31\nS187,2026-05-07T06,30.4,75,1006,1.89,720,29.9\nS187,2026-05-07T07,28,84,1006,2.44,580,31.3\nS187,2026-05-07T08,28,84,1004,1.28,364,31.8\nS187,2026-05-07T09,28.7,80,1004,1.86,331,30.5\nS187,2026-05-11T00,26.2,94,1008,0.94,62,26.8\nS187,2026-05-11T01,28.6,85,1009,0.4,252,29.6\nS187,2026-05-11T02,29.8,76,1009,0.35,450,30.4\nS187,2026-05-11T03,30.5,71,1010,1.9,673,31.5\nS187,2026-05-11T04,30.9,71,1009,1.8,793,28.3\nS187,2026-05-11T05,31.1,71,1008,2.28,879,27.6\nS187,2026-05-11T06,30.4,70,1008,0.89,756,29.8\nS187,2026-05-11T07,30.7,68,1006,1.94,674,30.8\nS187,2026-05-11T08,30.1,71,1005,1.52,547,30.4\nS187,2026-05-11T09,30.1,73,1005,1.16,450,28.2\nS187,2026-05-15T00,24.3,98,1008,1.64,40,26\nS187,2026-05-15T01,24.6,98,1009,1.68,48,25.4\nS187,2026-05-15T02,25.3,95,1009,0.47,89,25.1\nS187,2026-05-15T03,25,96,1010,1.86,154,25\nS187,2026-05-15T04,25.1,95,1009,1.14,119,25.1\nS187,2026-05-15T05,25.2,96,1008,0.7,46,25.2\nS187,2026-05-15T06,26.1,94,1007,3.62,186,25.4\nS187,2026-05-15T07,26.9,82,1006,3.59,299,27.5\nS187,2026-05-15T08,28.2,75,1005,2.93,568,27.6\nS187,2026-05-15T09,28.2,73,1005,2.95,449,25.9\nS187,2026-05-19T00,26.7,95,1008,0.49,66,25.7\nS187,2026-05-19T01,28.9,85,1009,0.51,245,29.3\nS187,2026-05-19T02,29.9,79,1008,0.71,366,30.2\nS187,2026-05-19T03,30.2,77,1008,0.97,351,30.2\nS187,2026-05-19T04,30.4,77,1008,1.12,400,31.5\nS187,2026-05-19T05,30.8,74,1007,1.24,532,29.3\nS187,2026-05-19T06,29.7,80,1006,2.26,743,31.3\nS187,2026-05-19T07,29.6,83,1006,1.2,617,32.4\nS187,2026-05-19T08,29.1,84,1005,1.24,503,31.4\nS187,2026-05-19T09,29.5,82,1004,0.97,411,31.6\nS187,2026-05-23T00,27.3,90,1010,1.17,61,26.8\nS187,2026-05-23T01,29.4,81,1011,1.3,221,30.2\nS187,2026-05-23T02,30.7,71,1011,1.52,469,29.7\nS187,2026-05-23T03,31,67,1011,2.08,569,29.6\nS187,2026-05-23T04,31.5,67,1011,1.85,771,31.8\nS187,2026-05-23T05,31.4,67,1010,2.14,832,32\nS187,2026-05-23T06,31,62,1009,1.65,691,27.5\nS187,2026-05-23T07,29.5,74,1009,2.61,545,25.2\nS187,2026-05-23T08,30.6,69,1008,1.39,609,26.6\nS187,2026-05-23T09,30.5,68,1008,0.59,364,27.3\nS187,2026-05-27T00,26.5,84,1011,1.61,58,24.7\nS187,2026-05-27T01,28.4,76,1011,1.39,245,27.4\nS187,2026-05-27T02,30.4,66,1011,0.81,455,30\nS187,2026-05-27T03,31.6,61,1011,2,617,31\nS187,2026-05-27T04,32.3,59,1011,1.93,775,31.2\nS187,2026-05-27T05,32.9,56,1010,2.44,858,31.4\nS187,2026-05-27T06,33,53,1009,3.67,810,31.3\nS187,2026-05-27T07,33,55,1009,3.93,761,30.1\nS187,2026-05-27T08,32.4,56,1008,3.24,600,28.9\nS187,2026-05-27T09,31,63,1008,2.56,393,29.4\nS187,2026-05-31T00,28.1,82,1009,2.77,61,27.2\nS187,2026-05-31T01,29.3,75,1009,2.19,236,29.2\nS187,2026-05-31T02,28.2,78,1010,1.28,433,29.9\nS187,2026-05-31T03,30,71,1010,0.93,548,30\nS187,2026-05-31T04,31.2,67,1010,1.93,728,31.4\nS187,2026-05-31T05,32,64,1009,2.4,840,32.6\nS187,2026-05-31T06,31.3,65,1008,2.59,847,30.2\nS187,2026-05-31T07,30.1,71,1008,1.45,591,27.7\nS187,2026-05-31T08,30.1,71,1007,1.93,579,27.3\nS187,2026-05-31T09,30.5,67,1007,2.64,413,27\nS187,2026-06-04T00,29.6,75,1008,3.2,59,27.9\nS187,2026-06-04T01,30,72,1009,3.57,200,29.9\nS187,2026-06-04T02,30.3,69,1010,3.81,364,30.2\nS187,2026-06-04T03,31.3,65,1010,4.25,490,31.5\nS187,2026-06-04T04,32.4,62,1009,4.55,749,30.9\nS187,2026-06-04T05,33.1,58,1008,4.43,835,31.8\nS187,2026-06-04T06,33.9,53,1007,4.75,838,31.5\nS187,2026-06-04T07,33.7,53,1006,4.78,711,31.7\nS187,2026-06-04T08,33.4,54,1006,3.68,631,30.5\nS187,2026-06-04T09,32.7,56,1006,2.38,395,29\nS187,2026-06-08T00,28.1,80,1010,2.39,43,26.8\nS187,2026-06-08T01,29,76,1011,2.62,135,28.6\nS187,2026-06-08T02,29.6,74,1011,3.05,291,30.8\nS187,2026-06-08T03,28.9,78,1011,2.83,265,30.8\nS187,2026-06-08T04,30.3,72,1010,2.14,542,32.8\nS187,2026-06-08T05,31,67,1010,2.57,678,30.5\nS187,2026-06-08T06,31.7,56,1010,3.43,685,30.9\nS187,2026-06-08T07,30.2,68,1008,1.97,547,29.6\nS187,2026-06-08T08,30.2,67,1009,2.92,481,28.7\nS187,2026-06-08T09,29.9,67,1008,3.4,331,26.3\nS187,2026-06-12T00,24.4,97,1013,1.7,31,25.5\nS187,2026-06-12T01,25.2,95,1014,1.81,182,28.2\nS187,2026-06-12T02,24.9,96,1015,3.42,169,28.7\nS187,2026-06-12T03,25.2,94,1014,2.87,286,25.2\nS187,2026-06-12T04,26.4,90,1014,2.56,432,22.7\nS187,2026-06-12T05,27.7,80,1013,2.48,408,22.8\nS187,2026-06-12T06,25.8,91,1013,1.22,804,26\nS187,2026-06-12T07,26.7,85,1012,1.3,176,26.2\nS187,2026-06-12T08,27.9,72,1010,1.4,335,25.2\nS187,2026-06-12T09,27.8,72,1010,1.95,174,24.9\nS187,2026-06-16T00,25.2,95,1011,1.48,32,25.7\nS187,2026-06-16T01,26.3,91,1011,1.24,139,27\nS187,2026-06-16T02,28,81,1012,1.7,350,28.7\nS187,2026-06-16T03,29.4,73,1011,2.24,537,30.9\nS187,2026-06-16T04,30.1,71,1011,2.69,604,30.8\nS187,2026-06-16T05,30.8,66,1010,2.93,723,30.5\nS187,2026-06-16T06,31.2,61,1010,3.67,758,30.5\nS187,2026-06-16T07,30.7,63,1009,3.83,558,31\nS187,2026-06-16T08,29.7,69,1008,3.83,327,30.5\nS187,2026-06-16T09,29.7,68,1008,3.62,383,30.6\nS187,2026-06-20T00,25.1,95,1011,1.83,46,25.5\nS187,2026-06-20T01,26.2,91,1011,0.3,127,29.2\nS187,2026-06-20T02,27.6,85,1012,2.06,308,27.9\nS187,2026-06-20T03,26.5,89,1012,2.37,408,26\nS187,2026-06-20T04,27.6,83,1012,1.61,434,29.2\nS187,2026-06-20T05,28.5,76,1011,2.29,553,30\nS187,2026-06-20T06,29.6,70,1010,2.52,702,30.1\nS187,2026-06-20T07,29.7,72,1009,2.26,701,30.1\nS187,2026-06-20T08,29.6,73,1008,1.98,613,28.9\nS187,2026-06-20T09,29.4,71,1007,1.91,440,28.6\nS187,2026-06-24T00,24.8,99,1010,0.16,47,23.5\nS187,2026-06-24T01,25.3,98,1010,1.11,68,25.5\nS187,2026-06-24T02,26.8,89,1010,0.25,219,26.5\nS187,2026-06-24T03,28.8,78,1010,0.65,462,29.9\nS187,2026-06-24T04,29.6,74,1010,1.74,649,28.7\nS187,2026-06-24T05,27.5,85,1009,2.29,754,31.6\nS187,2026-06-24T06,30,69,1008,3.15,600,25.7\nS187,2026-06-24T07,26.6,88,1008,1.6,535,26.2\nS187,2026-06-24T08,27.3,85,1008,1.08,319,28.4\nS187,2026-06-24T09,28.4,79,1007,1.42,399,27.8\nS187,2026-06-28T00,27.2,87,1009,1.68,48,26.2\nS187,2026-06-28T01,29.4,74,1009,2.06,210,28.9\nS187,2026-06-28T02,30.4,68,1009,2.53,420,29.5\nS187,2026-06-28T03,31,66,1010,2.65,571,31.1\nS187,2026-06-28T04,31.7,62,1009,2.49,672,29.9\nS187,2026-06-28T05,31.9,60,1009,2.84,618,30.1\nS187,2026-06-28T06,31.8,59,1008,3.24,506,31.6\nS187,2026-06-28T07,32.3,57,1007,3.37,664,31.4\nS187,2026-06-28T08,31.7,58,1006,4.12,452,31.4\nS187,2026-06-28T09,30.8,62,1006,4.1,411,30.5\nS187,2026-07-02T00,24.6,99,1009,0.51,39,24.8\nS187,2026-07-02T01,26,95,1010,0.63,112,25.8\nS187,2026-07-02T02,27.4,87,1010,0.85,268,27.7\nS187,2026-07-02T03,28.1,79,1010,1.96,386,27.9\nS187,2026-07-02T04,28.6,78,1010,2.15,551,28\nS187,2026-07-02T05,29,76,1009,2.86,707,28.2\nS187,2026-07-02T06,28.7,76,1009,2.59,777,28.2\nS187,2026-07-02T07,29,73,1008,2.46,538,28.9\nS187,2026-07-02T08,29,72,1008,2.11,497,30.1\nS187,2026-07-02T09,28.9,73,1007,1.66,375,28.8\nS187,2026-07-06T00,25.4,93,1011,1.08,42,24.7\nS187,2026-07-06T01,27.2,86,1011,0.29,196,26.4\nS187,2026-07-06T02,28.5,77,1011,2.17,288,30.4\nS187,2026-07-06T03,29.9,69,1011,2.69,547,30.7\nS187,2026-07-06T04,31,63,1010,2.65,731,29.4\nS187,2026-07-06T05,31.7,60,1010,2.76,801,30.5\nS187,2026-07-06T06,32.1,58,1010,2.66,691,31\nS187,2026-07-06T07,31.7,59,1009,2.63,574,31.7\nS187,2026-07-06T08,30.9,62,1008,3.33,612,29.5\nS187,2026-07-06T09,30.1,68,1008,0.85,412,27.2\nS187,2026-07-10T00,27.4,84,1010,2.37,42,25.1\nS187,2026-07-10T01,28.2,77,1011,2.49,214,27.6\nS187,2026-07-10T02,29.4,70,1012,2.08,384,29.6\nS187,2026-07-10T03,31,61,1011,3.19,600,29\nS187,2026-07-10T04,31,61,1011,3.45,703,31.3\nS187,2026-07-10T05,31.3,61,1010,3.12,804,30.3\nS187,2026-07-10T06,31.7,59,1009,3.2,826,29.3\nS187,2026-07-10T07,31.6,59,1008,3.1,773,30.1\nS187,2026-07-10T08,31.5,58,1008,3.01,659,30.6\nS187,2026-07-10T09,31.1,59,1008,3.1,493,29.2\nS187,2026-07-14T00,27.7,81,1009,3.34,37,26.4\nS187,2026-07-14T01,28.8,72,1010,4.25,192,28.1\nS187,2026-07-14T02,29.8,68,1010,4.59,419,28.9\nS187,2026-07-14T03,30.8,62,1010,4.54,592,28.9\nS187,2026-07-14T04,31.2,60,1010,4.79,655,29.3\nS187,2026-07-14T05,31.7,58,1009,4.57,751,28.8\nS187,2026-07-14T06,32.8,52,1009,4.81,785,30.8\nS187,2026-07-14T07,32.2,53,1008,4.71,739,29.4\nS187,2026-07-14T08,31.8,54,1008,4.26,561,29.2\nS187,2026-07-14T09,31.3,56,1008,4.27,412,28.4\nS187,2026-07-18T00,27.3,84,1010,1.84,41,25.6\nS187,2026-07-18T01,28.8,76,1011,1.71,204,28.9\nS187,2026-07-18T02,29.9,69,1011,2.59,389,29.5\nS187,2026-07-18T03,30.7,64,1011,2.5,531,31\nS187,2026-07-18T04,31.7,58,1010,2.86,693,31\nS187,2026-07-18T05,32,56,1010,2.99,810,30.5\nS187,2026-07-18T06,33.4,51,1009,3.51,836,31.4\nS187,2026-07-18T07,32.7,52,1008,3.39,721,29.9\nS187,2026-07-18T08,31.7,55,1008,3.65,616,30.6\nS187,2026-07-18T09,31.3,58,1008,2.41,362,27.1\nS187,2026-07-22T00,27.8,77,1011,2.28,41,25.8\nS187,2026-07-22T01,29.3,69,1012,2.05,195,29.1\nS187,2026-07-22T02,30.2,63,1012,2.67,433,29.3\nS187,2026-07-22T03,30.2,64,1012,1.79,553,29.1\nS187,2026-07-22T04,30.2,65,1011,2.01,566,23.9\nS187,2026-07-22T05,30.5,64,1011,2.36,716,24.9\nS187,2026-07-22T06,27.8,75,1011,3.76,548,24.8\nS187,2026-07-22T07,26.9,81,1011,3.86,455,25.9\nS187,2026-07-22T08,27.5,76,1009,2.47,441,27.7\nS187,2026-07-22T09,28,75,1010,2.1,428,28\nS187,2026-07-26T00,24.6,97,1008,2.12,38,25.2\nS187,2026-07-26T01,25.3,95,1009,2.13,116,24.5\nS187,2026-07-26T02,26,93,1009,1.63,231,26.3\nS187,2026-07-26T03,27.6,82,1009,2.76,424,27.4\nS187,2026-07-26T04,26.9,85,1009,3.37,601,25.7\nS187,2026-07-26T05,27.9,81,1009,3.02,648,25.5\nS187,2026-07-26T06,27.7,77,1008,4.09,493,27.2\nS187,2026-07-26T07,27.5,77,1007,3.61,382,26.6\nS187,2026-07-26T08,28.4,74,1007,3.15,572,27.9\nS187,2026-07-26T09,28.6,72,1007,2.51,327,30\n";

// raw:/Users/anup/Desktop/open-source/heatclause/data/proof/thermofeel-rh.csv
var thermofeel_rh_default = "1.593338040156356250e+01\n5.431187349108785867e+01\n7.475367166072004466e+01\n7.476893544122809487e+01\n7.473768704159671472e+01\n7.447181752816311473e+01\n7.432279549994865420e+01\n7.380188606809416285e+01\n7.341056009898933610e+01\n7.322246822518397380e+01\n7.250734746280211596e+01\n7.216394412987682472e+01\n7.205100809325611522e+01\n7.190205471919334457e+01\n7.188580220386938890e+01\n7.192793704111620912e+01\n7.218687352316112538e+01\n7.236655250487498847e+01\n7.254480365793111218e+01\n7.298998651223007528e+01\n7.330369794555531371e+01\n7.351136309945984237e+01\n7.385575747980008998e+01\n7.422140283451209086e+01\n7.479262816433472949e+01\n7.496245363839334175e+01\n6.027807908674886050e+01\n6.116350542801859547e+01\n6.265934729765552902e+01\n6.325053812274813225e+01\n6.359493757165338934e+01\n6.271877124438971407e+01\n6.100670075845970786e+01\n5.923718916980084259e+01\n5.495518530019938197e+01\n5.148023046395510249e+01\n4.710184475557953476e+01\n4.604280312532325325e+01\n4.536399093694404883e+01\n4.485885538811872664e+01\n4.486387389750635890e+01\n4.627929043884405047e+01\n4.750774381077805941e+01\n5.009226066528425747e+01\n5.131354596661500267e+01\n5.230987424579638656e+01\n5.503447741784442826e+01\n5.660715077821908636e+01\n5.873682543466169648e+01\n5.968224205245618208e+01\n";

// raw:/Users/anup/Desktop/open-source/heatclause/data/proof/thermofeel-testcases.csv
var thermofeel_testcases_default = "t2m,td,va,mrt,ssrd,ssr,fdir,strd,strr,cossza,phase,va_height\n310,280,2,300,604146.4934,471818.4047,374150.1613,1061213.026,-182697.0581,0.5,0,1.1\n300,290,0.02,310,604135.6459,467182.8535,377084.2418,1061000.88,-183218.3389,0.5,0,2\n277.2389906,273.1714606,0.593496491,286.1076888,607954.4988,464531.3685,383763.4185,1061090.975,-184536.641,0.5,0,2\n277.2591703,273.1937724,0.595188065,286.0947245,613806.0391,463360.748,391216.865,1061362.781,-186295.6522,0.5,0,1\n277.308519,273.2357245,0.59139734,286.3013872,619349.7246,462326.8618,398038.656,1062483.857,-187558.5468,0.5,0,1\n277.3909203,273.2663416,0.588018832,286.6247198,626611.6574,463422.8903,406661.4142,1063639.659,-189544.4074,0.5,1,3\n277.4524924,273.2982668,0.586133972,286.9634654,634958.4938,465688.5296,416602.6614,1064458.324,-192353.5672,0.5,1,3\n277.5995138,273.3434304,0.587850725,287.2346953,638089.8374,463850.5467,418866.7224,1066043.249,-194661.435,0.5,1,4\n277.678649,273.3466053,0.593061464,287.3816786,640019.2777,462945.2204,421673.0028,1066746.799,-196444.7543,0.5,0,2\n277.7228536,273.3539219,0.601244294,287.4637223,640410.8627,462155.3652,419824.8029,1067336.05,-197664.0635,0.5,0,2.5\n277.870591,273.3611911,0.615785014,287.4545787,638792.3388,461756.8559,415650.9125,1068122.252,-197589.6995,0.5,1,2\n277.8814928,273.3063525,0.628394661,287.3646308,635584.0114,461202.0164,408335.8078,1068203.503,-197590.897,0.5,1,3\n277.884317,273.2875225,0.588446883,287.3136236,630481.8483,460289.0274,399329.7916,1068392.363,-196857.0682,0.5,0,3\n277.8891662,273.2637218,0.604020842,287.3821844,621667.5066,456869.1349,385637.49,1068169.983,-195581.8451,0.5,0,7\n277.8774085,273.2493002,0.615553197,287.4197866,614237.4196,456246.8504,373770.3466,1067967.474,-193696.8338,0.5,0,8.1\n277.8531221,273.2339909,0.627575186,287.3443483,607334.0657,455898.3474,363492.196,1067555.128,-191744.13,0.5,0,3\n277.7811378,273.2141226,0.63489218,287.3359156,599884.351,454574.0911,355507.6781,1066978.29,-189974.5421,0.5,1,3\n277.7437612,273.2123169,0.640556161,287.3421787,595535.4156,454989.4323,351647.942,1066376.425,-188286.8433,0.5,1,10\n277.7112186,273.2148007,0.638653724,287.1581509,598018.442,460275.7022,356502.5689,1065224.969,-187423.5995,0.5,1,10\n277.6046405,273.1962173,0.63114137,286.9335482,600017.3812,463382.585,359219.4935,1063973.303,-187052.6959,0.5,1,10\n277.5426588,273.1954158,0.624581205,286.6913858,606216.1076,471800.0723,369917.6838,1062504.081,-186480.8571,0.5,1,10\n277.4993309,273.1925126,0.620791144,286.4055677,609642.2612,476577.9795,377509.8484,1061142.852,-185884.2178,0.5,1,10\n277.4226935,273.182808,0.617573567,286.2041866,609186.5151,476321.9333,378997.3533,1060479.824,-184881.7671,0.5,1,10\n277.3293406,273.1605508,0.618307339,286.0573686,607051.8129,472896.5499,379671.46,1059414.56,-184564.265,0.5,0,5\n277.1884247,273.1297419,0.576412681,286.0605351,604146.4934,471818.4047,374150.1613,1061213.026,-182697.0581,0.5,0,5\n277.1633687,273.1366793,0.588763085,286.0237087,604135.6459,467182.8535,377084.2418,1061000.88,-183218.3389,0.5,0,1.1\n294.7049414,286.6846011,1.161550529,295.1830954,607954.4988,464531.3685,383763.4185,1061090.975,-184536.641,0.5,0,1.1\n294.5475576,286.760636,1.128357599,295.3045789,613806.0391,463360.748,391216.865,1061362.781,-186295.6522,0.5,0,1.1\n294.1599712,286.7666773,1.104880885,295.389771,619349.7246,462326.8618,398038.656,1062483.857,-187558.5468,0.5,0,1.1\n294.1065765,286.8605932,1.094489915,295.3624206,626611.6574,463422.8903,406661.4142,1063639.659,-189544.4074,0.5,0,1.1\n294.1180194,286.9549267,1.101539145,295.3671033,634958.4938,465688.5296,416602.6614,1064458.324,-192353.5672,0.5,0,1.1\n294.5060604,287.107828,1.10689163,295.4936086,638089.8374,463850.5467,418866.7224,1066043.249,-194661.435,0.5,0,1.1\n294.9233062,287.0745487,1.108938435,295.7786808,640019.2777,462945.2204,421673.0028,1066746.799,-196444.7543,0.5,0,1.1\n295.4332549,287.0998115,1.099645879,296.097525,640410.8627,462155.3652,419824.8029,1067336.05,-197664.0635,0.5,0,1.1\n296.6268255,287.0570729,1.059064096,296.3259857,638792.3388,461756.8559,415650.9125,1068122.252,-197589.6995,0.5,0,1.1\n297.5355211,286.8916228,0.986168144,296.496761,635584.0114,461202.0164,408335.8078,1068203.503,-197590.897,0.5,0,2\n298.8779182,286.7538715,0.753689966,296.6238832,630481.8483,460289.0274,399329.7916,1068392.363,-196857.0682,0.5,0,2.3\n299.1527247,286.65437,0.667888613,296.6378338,621667.5066,456869.1349,385637.49,1068169.983,-195581.8451,0.5,0,3.1\n299.3098773,286.5689173,0.602556784,296.6926123,614237.4196,456246.8504,373770.3466,1067967.474,-193696.8338,0.5,0,3.7\n299.3792419,286.4600046,0.573548251,296.7608693,607334.0657,455898.3474,363492.196,1067555.128,-191744.13,0.5,0,4.1\n299.3348408,286.4215638,0.5872479,296.7120885,599884.351,454574.0911,355507.6781,1066978.29,-189974.5421,0.5,0,6\n298.8329913,286.4427335,0.64293419,296.6221912,595535.4156,454989.4323,351647.942,1066376.425,-188286.8433,0.5,0,6.7\n298.5542755,286.5909325,0.720602297,296.4797594,598018.442,460275.7022,356502.5689,1065224.969,-187423.5995,0.5,0,6.1\n297.8070004,286.7210061,0.85995015,296.2775643,600017.3812,463382.585,359219.4935,1063973.303,-187052.6959,0.5,0,6\n297.3827218,286.701189,1.006167776,296.1308198,606216.1076,471800.0723,369917.6838,1062504.081,-186480.8571,0.5,0,10\n297.1237351,286.7579899,1.131272342,295.8772361,609642.2612,476577.9795,377509.8484,1061142.852,-185884.2178,0.5,0,10\n296.3674454,286.8385334,1.2328481,295.615494,609186.5151,476321.9333,378997.3533,1060479.824,-184881.7671,0.5,0,10\n295.8409119,286.7819523,1.306654354,295.3409148,607051.8129,472896.5499,379671.46,1059414.56,-184564.265,0.5,0,10\n295.134364,286.6894838,1.288424294,295.156442,609186.5151,476321.9333,378997.3533,1060479.824,-184881.7671,0.5,0,10\n294.9283569,286.7416997,1.320881286,295.0902649,607051.8129,472896.5499,379671.46,1059414.56,-184564.265,0.5,0,10\n";

// raw:/Users/anup/Desktop/open-source/heatclause/data/proof/thermofeel-wbt.csv
var thermofeel_wbt_default = "2.922771135010999615e+02\n2.934305497049537621e+02\n2.749798521002234679e+02\n2.750001494073050026e+02\n2.750443278768586310e+02\n2.751010152148113548e+02\n2.751472793704963351e+02\n2.752443540356429708e+02\n2.752875844457987000e+02\n2.753141307089621250e+02\n2.753956774422295553e+02\n2.753783739077288146e+02\n2.753719767248563244e+02\n2.753645994880805574e+02\n2.753522784881074585e+02\n2.753328821333162750e+02\n2.752860587967730908e+02\n2.752653249732093741e+02\n2.752489932352569326e+02\n2.751843229691301076e+02\n2.751509950044194852e+02\n2.751267316040665492e+02\n2.750819139391959425e+02\n2.750229098753528660e+02\n2.749351260457923445e+02\n2.749249032411001963e+02\n2.895943116804715487e+02\n2.895707592334808851e+02\n2.894174946640179655e+02\n2.894463720340664850e+02\n2.895017983201842640e+02\n2.897395585843706840e+02\n2.898888629103834091e+02\n2.901069686048510334e+02\n2.905642724905493424e+02\n2.908444663605401956e+02\n2.913106016611284872e+02\n2.913701277980465534e+02\n2.913901437265361665e+02\n2.913641514359906637e+02\n2.913278304914195473e+02\n2.911392805209436005e+02\n2.911013659733160921e+02\n2.908674239815580904e+02\n2.906870710394375692e+02\n2.906114546184672349e+02\n2.903474309450928104e+02\n2.901054159536870998e+02\n2.897710323769067600e+02\n2.897148532552074585e+02\n";

// src/proof/data.ts
var lines = (text) => text.trim().split(/\r?\n/);
var numbers = (line) => line.split(",").map(Number);
var referenceRows = () => lines(reference_wbgt_default).slice(1).map((l) => {
  const [y, mo, d, h, lat, lon, solarWm2, pressureHpa, airC, rhPct, windMs, , , , wbgtC] = numbers(
    l.slice(l.indexOf(",") + 1)
  );
  return {
    set: l.slice(0, l.indexOf(",")),
    place: { lat, lon, zone: "UTC" },
    reading: {
      utc: Date.UTC(y, mo - 1, d, h),
      from: "estimate",
      airC,
      rh: rhPct,
      windMs,
      solarWm2,
      pressureHpa
    },
    wbgtC
  };
});
function singaporeRows() {
  const all2 = lines(singapore_measured_wbgt_default);
  const stations = /* @__PURE__ */ new Map();
  for (const l of all2) {
    const [id, lat, lon] = l.startsWith("# S") ? l.slice(2).split(",") : [];
    if (id) stations.set(id, { lat: Number(lat), lon: Number(lon), zone: "Asia/Singapore" });
  }
  return all2.filter((l) => !l.startsWith("#") && !l.startsWith("station,")).map((l) => {
    const [station, hour, airC, rhPct, pressureHpa, windMs, solarWm2, measured] = l.split(",");
    return {
      place: stations.get(station),
      reading: {
        utc: Date.parse(`${hour}:00Z`),
        from: "estimate",
        airC: Number(airC),
        rh: Number(rhPct),
        pressureHpa: Number(pressureHpa),
        windMs: Number(windMs),
        solarWm2: Number(solarWm2)
      },
      measured: Number(measured)
    };
  });
}
var nwsChart = () => lines(nws_chart_default).slice(1).map((l) => {
  const [rhPct, airF, chartF] = numbers(l);
  return { rh: rhPct, airF, chartF };
});
var KMA_CELLS = [
  { airC: 28, rh: 40, value: 26.6 },
  { airC: 34, rh: 40, value: 32.4 },
  { airC: 40, rh: 40, value: 38.2 },
  { airC: 31, rh: 50, value: 30.5 },
  { airC: 37, rh: 55, value: 37 },
  { airC: 28, rh: 65, value: 28.9 },
  { airC: 34, rh: 65, value: 34.9 },
  { airC: 40, rh: 65, value: 41 },
  { airC: 31, rh: 75, value: 32.7 },
  { airC: 37, rh: 80, value: 39.3 },
  { airC: 28, rh: 90, value: 30.8 },
  { airC: 34, rh: 90, value: 37 }
];
function thermofeelRows() {
  const humid = lines(thermofeel_rh_default).map(Number);
  const expected = lines(thermofeel_wbt_default).map(Number);
  return lines(thermofeel_testcases_default).slice(1).map((l, i) => ({
    airC: numbers(l)[0] - 273.15,
    rh: humid[i],
    wetBulbC: expected[i] - 273.15
  }));
}

// src/proof/science.ts
var NIOSH2 = {
  title: "NIOSH 2016-106, Occupational Exposure to Heat and Hot Environments",
  url: "https://www.cdc.gov/niosh/docs/2016-106/pdfs/2016-106.pdf"
};
var niosh = (where) => ({ ...NIOSH2, where });
var health = {
  id: "niosh",
  title: "The NIOSH health limit",
  about: "The line shown above the laws. It is a health recommendation, not law.",
  checks: [
    {
      id: "H1",
      claim: "NIOSH's converted work rate: 300 kcal an hour is 348.9 W",
      source: niosh("page 4"),
      expected: 348.9,
      tolerance: 0.1,
      toleranceReason: "the source prints one decimal",
      unit: "W",
      run: () => wattsFromKcalPerHour(300)
    },
    {
      id: "H2",
      claim: "NIOSH's own example for a worker used to the heat: 27.8 \xB0C",
      source: niosh("page 4, worked example"),
      expected: 27.8,
      tolerance: 0.05,
      toleranceReason: "the source prints one decimal",
      unit: "\xB0C",
      knownDifference: "The equation NIOSH gives on page 93 for this limit returns 27.46 \xB0C at 348.9 W. The example on page 4 was read off a chart. This tool uses the equation.",
      run: () => nioshLimitC(348.9, true)
    },
    {
      id: "H3",
      claim: "and for a worker new to the heat: 25 \xB0C",
      source: niosh("page 4, worked example"),
      expected: 25,
      tolerance: 0.05,
      toleranceReason: "the source prints a rounded number",
      unit: "\xB0C",
      knownDifference: "The equation on page 93 returns 24.05 \xB0C. The example was read off a chart.",
      run: () => nioshLimitC(348.9, false)
    }
  ]
};
var ARGONNE = {
  title: "Argonne National Laboratory's WBGT program, wbgt.c version 1.1, compiled and run by us",
  url: "https://raw.githubusercontent.com/mdljts/wbgt/master/src/wbgt.c.original"
};
async function worst(set) {
  const model = (await estimator()).model;
  return Math.max(
    ...referenceRows().filter((r) => r.set === set).map((r) => Math.abs((model(r.place, r.reading)?.wbgtC ?? Number.NaN) - r.wbgtC))
  );
}
var bandFrom = (t, windMs, solar) => {
  if (solar <= 0) return t.night;
  const b = [1.5, 2.5, 4, Infinity].findIndex((u) => windMs < u);
  const s = [200, 500, 750, Infinity].findIndex((u) => solar <= u);
  return t.sunlit[b]?.[s];
};
async function covered(band) {
  const model = (await estimator()).model;
  const rows = singaporeRows();
  const inside = rows.filter((row) => {
    const estimate = model(row.place, row.reading)?.wbgtC ?? Number.NaN;
    const error = estimate - row.measured;
    const [p05, p95] = band({ ...row, estimate });
    return error >= p05 && error <= p95;
  });
  return Math.round(1e3 * inside.length / rows.length) / 10;
}
async function underRange(from) {
  const model = (await estimator()).model;
  const high = singaporeRows().flatMap((row) => {
    const estimate = model(row.place, row.reading)?.wbgtC ?? Number.NaN;
    return estimate >= from ? [{ ...row, estimate }] : [];
  });
  const under = high.filter(({ reading, estimate, measured }) => {
    const [, p95] = wbgtBand(reading.windMs, reading.solarWm2, estimate);
    return measured < estimate - p95 - 1e-9;
  });
  return Math.round(1e3 * under.length / high.length) / 10;
}
var NEA = {
  title: "Singapore's WBGT station readings (National Environment Agency, data.gov.sg)",
  where: "7,578 station hours, 08:00 to 17:59, April to July 2026",
  url: "https://api-open.data.gov.sg/v2/real-time/api/weather?api=wbgt"
};
var wbgt = {
  id: "wbgt",
  title: "WBGT from weather data",
  about: "The estimate is only as good as two things: the physics, checked here against the original program, and the weather model, checked against real meters.",
  checks: [
    {
      id: "W1",
      claim: "Our WBGT equals the reference program over 24 hours in Patna (largest gap)",
      source: { ...ARGONNE, where: "30 May 2024, 24 hours" },
      expected: 0,
      tolerance: 5e-3,
      toleranceReason: "the reference output is printed to four decimals; 0.00006 was seen",
      unit: "\xB0C",
      run: () => worst("patna")
    },
    {
      id: "W2",
      claim: "and over 400 random hours anywhere (largest gap)",
      source: { ...ARGONNE, where: "400 random inputs" },
      expected: 0,
      tolerance: 0.01,
      toleranceReason: "single against double precision arithmetic; 0.00015 was seen",
      unit: "\xB0C",
      run: () => worst("random")
    },
    {
      id: "A1",
      claim: "About nine real Singapore meter readings in ten fall inside the error band we draw",
      source: NEA,
      expected: 90,
      tolerance: 2,
      toleranceReason: "the band is made for about 90 %; the line set beforehand was at least 88 %",
      unit: "%",
      run: () => covered((r) => wbgtBand(r.reading.windMs, r.reading.solarWm2, r.estimate))
    },
    {
      id: "A3",
      claim: "Where our estimate is 35 \xB0C or more, about one meter in twenty reads under the range we draw",
      source: { ...NEA, where: "the 58 of those hours with an estimate of 35 \xB0C or more" },
      expected: 5,
      tolerance: 5,
      toleranceReason: "one hour of the 58 is 1.7 %; before the range widened with the estimate this was 29 %",
      unit: "%",
      run: () => underRange(35)
    },
    {
      id: "A2",
      claim: "A band made from Japan alone would hold as well in Singapore",
      source: NEA,
      expected: 90,
      tolerance: 2,
      toleranceReason: "the same line as for the band we use",
      unit: "%",
      knownDifference: "It does worse. This is the honest figure for a country the band never saw: expect the true value outside the band more often than one hour in ten in an untested climate.",
      run: () => covered(
        (r) => bandFrom(study_default.japanOnlyBands, r.reading.windMs, r.reading.solarWm2)
      )
    }
  ]
};
var KMA = {
  title: "Korean labour ministry, apparent temperature table",
  url: "https://www.moel.go.kr/local/jeonju/news/notice/noticeView.do?bbs_seq=20250701161"
};
var oneDecimal = (id, claim, where, expected, run) => ({
  id,
  claim,
  source: { ...KMA, where },
  expected,
  tolerance: 0.05,
  toleranceReason: "the table prints one decimal",
  unit: "\xB0C",
  run
});
var STULL = {
  title: "Stull, Wet-bulb temperature from relative humidity and air temperature (2011)",
  url: "https://doi.org/10.1175/JAMC-D-11-0143.1"
};
var korean = {
  id: "apparent",
  title: "Korean apparent temperature and wet bulb",
  about: "Korea's lines are written in this measure, which is built on Stull's wet-bulb formula.",
  checks: [
    oneDecimal(
      "T1",
      "Korean table: 33 \xB0C at 55 % humidity",
      "table row 55 %",
      33,
      () => kmaApparentC(33, 55)
    ),
    oneDecimal("T2", "Korean table: 40 \xB0C at 90 %", "table row 90 %", 43.3, () => kmaApparentC(40, 90)),
    {
      ...oneDecimal(
        "T3",
        "Twelve cells from the corners, edges and middle of the Korean table (largest gap)",
        "the corners, edges and middle of the table",
        0,
        () => Math.max(...KMA_CELLS.map((c) => Math.abs(kmaApparentC(c.airC, c.rh) - c.value)))
      ),
      toleranceReason: "the table prints one decimal"
    },
    {
      id: "T4",
      claim: "Stull's worked value: 20 \xB0C and 50 % give a wet bulb of 13.7 \xB0C",
      source: { ...STULL, where: "the worked example" },
      expected: 13.7,
      tolerance: 0.05,
      toleranceReason: "the source prints one decimal",
      unit: "\xB0C",
      run: () => stullWetBulbC(20, 50)
    },
    {
      id: "T5",
      claim: "Our wet bulb equals ECMWF's thermofeel on its 50 test rows (largest gap)",
      source: {
        title: "thermofeel test data",
        where: "wbt.csv",
        url: "https://github.com/ecmwf/thermofeel/tree/main/tests"
      },
      expected: 0,
      tolerance: 1e-6,
      toleranceReason: "floating point; the two are the same formula written separately",
      unit: "\xB0C",
      run: () => Math.max(...thermofeelRows().map((r) => Math.abs(stullWetBulbC(r.airC, r.rh) - r.wetBulbC)))
    }
  ]
};
var NWS = {
  title: "US National Weather Service heat index chart",
  url: "https://www.weather.gov/ama/heatindex"
};
var cell = (id, airF, rh, expected) => ({
  id,
  claim: `Heat index at ${airF} \xB0F and ${rh} %: the chart says ${expected} \xB0F`,
  source: { ...NWS, where: `chart, row ${rh} %, column ${airF} \xB0F` },
  expected,
  tolerance: 0.5,
  toleranceReason: "the chart prints whole degrees",
  unit: "\xB0F",
  run: () => heatIndexF(airF, rh)
});
var heatIndex = {
  id: "heat-index",
  title: "Heat index",
  about: "Oregon's lines are written in the heat index. The chart and the Weather Service's own equation do not agree everywhere.",
  checks: [
    cell("X1", 90, 50, 95),
    cell("X2", 100, 40, 109),
    cell("X3", 110, 40, 136),
    {
      id: "X4",
      claim: "All 135 cells of the chart come out the same after rounding (cells that do)",
      source: { ...NWS, where: "whole chart" },
      expected: 135,
      unit: "cells",
      knownDifference: "125 cells agree. Eight, at 80 to 86 \xB0F and 90 % humidity or more, are printed without the Weather Service's own high-humidity adjustment. 90 \xB0F at 45 % prints 93 where the equation gives 92.49, and at 70 % prints 105 where it gives 105.92. The largest gap is 2.3 \xB0F. This tool follows the equation.",
      run: () => nwsChart().filter((c) => Math.round(heatIndexF(c.airF, c.rh)) === c.chartF).length
    },
    {
      ...cell("X5", 80, 100, 87),
      knownDifference: "The Weather Service's own high-humidity adjustment gives 89.29 \xB0F. The chart leaves it out."
    }
  ]
};
var SPA = {
  title: "Reda and Andreas, Solar Position Algorithm (NREL/TP-560-34302)",
  where: "Table A5.1, page A-16: 17 October 2003, 19:30:30 UTC, 39.742476 N 105.1786 W",
  url: "https://docs.nlr.gov/docs/fy08osti/34302.pdf"
};
var nrel = () => sunPosition(Date.UTC(2003, 9, 17, 19, 30, 30), 39.742476, -105.1786);
var sun = {
  id: "sun",
  title: "The sun",
  about: "The shadow at the top of the page is drawn from these two numbers.",
  checks: [
    {
      id: "P1",
      claim: "The sun's height in the national laboratory's worked example (angle from overhead)",
      source: SPA,
      expected: 50.11162,
      tolerance: 0.03,
      toleranceReason: "we leave out refraction by the air, worth 0.016\xB0 here",
      unit: "\xB0",
      run: () => 90 - nrel().elevation
    },
    {
      id: "P2",
      claim: "and its compass direction",
      source: SPA,
      expected: 194.34024,
      tolerance: 0.01,
      toleranceReason: "the simpler NOAA equations against the full algorithm",
      unit: "\xB0",
      run: () => nrel().azimuth
    }
  ]
};
function sameLine(t) {
  const above = t.comparison === "above";
  const holds = (f) => {
    const held = t.metric === "heatIndex" ? { heatIndexF: exact(f) } : { air: exact((f - 32) * 5 / 9) };
    const law = hourOf(t.rule, held);
    return law.clauses.find((c) => c.clauseId === t.clause)?.state === "applied";
  };
  const known = RULES.find((r) => r.id === t.rule)?.clauses.some((c) => c.id === t.clause) ?? false;
  return known && !holds(t.value - 0.01) && holds(t.value) === !above && holds(t.value + 0.01);
}
var independent = {
  id: "independent",
  title: "Against an independent reading of the US rules",
  about: "blackglobe is an open rule set for US states, written by other people. Its lines and ours should be the same.",
  checks: [
    {
      id: "B1",
      claim: "Eleven US limits fall where an independent rule set puts them (limits that agree)",
      source: {
        title: "blackglobe, packages/rules",
        where: "California, Washington and Oregon rule data, commit 8d1806d",
        url: us_thresholds_default.from
      },
      expected: 11,
      unit: "limits",
      run: () => us_thresholds_default.thresholds.filter(sameLine).length
    }
  ]
};
var scienceGroups = [health, wbgt, korean, heatIndex, sun, independent];

// src/proof/checks.ts
var groups = [...lawGroups, ...scienceGroups];
export {
  groups
};
