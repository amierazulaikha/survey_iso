/* TESTIMONIAL LETTER OF REFUSAL OF TREATMENT/PROCEDURE
   PER/REFUSE/2016 - A4 portrait, 1 page
   Filename: akasia-14-testimonial-letter-of-refusal-of-treatment-procedure.js */
(function () {
    const F = NFHPD.F;

    function page1() {
        return F.page(`
      <!-- HEADER -->
      <div class="c" style="margin-bottom:5mm">
        <img src="assets/jata-negara.png" alt="Jata Negara Malaysia" style="width:18mm;height:auto;display:inline-block;margin-bottom:2mm">
        <div class="ln-row" style="justify-content:center;margin:0;font-size:10.5pt">
          <span class="b ln-l">HOSPITAL</span>
          ${F.in({ c: 'w60' })}
        </div>
      </div>

      <!-- TITLE & FORM CODE -->
      <div class="c" style="font-size:10pt;margin-bottom:6mm">
        <span class="b" style="text-decoration:underline">TESTIMONIAL LETTER OF REFUSAL OF TREATMENT/PROCEDURE</span>
        <span class="sm" style="margin-left:3mm">PER/REFUSE/2016</span>
      </div>

      <!-- DECLARATION PARAGRAPHS -->
      <div style="font-size:9pt;line-height:1.7;margin-bottom:8mm">
        <div class="ln-row" style="margin:0 0 1mm;flex-wrap:wrap">
          <span>I,</span>
          ${F.in({ c: 'grow', pt: 'name' })}
          <span>IC/ID No.</span>
          ${F.in({ c: 'w45', pt: 'ic' })}
          <span>,</span>
        </div>

        <div class="ln-row" style="margin:0 0 1mm;flex-wrap:wrap">
          <span>*patient/parent/spouse/son/daughter/guardian/relative of the patient</span>
          ${F.in({ c: 'grow' })}
        </div>

        <div class="ln-row" style="margin:0 0 1mm;flex-wrap:wrap">
          <span>IC/ID No.</span>
          ${F.in({ c: 'w40' })}
          <span>, refuse the treatment/procedure of</span>
          ${F.in({ c: 'grow' })}
        </div>

        <div style="margin-bottom:3mm">
          For *me/the patient. I have been given the detailed explanation of the treatment/procedure including the purpose and benefit(s).
        </div>

        <div style="text-indent:10mm;margin-bottom:3mm">
          I have also been explained and understood the possible risks(s) if the treatment/procedure is not performed.
        </div>

        <div style="text-indent:10mm;margin-bottom:3mm">
          I confess that this decision was made on my own free will. I shall be fully responsible for any possible consequence(s) arising from this action.
        </div>

        <div style="text-indent:10mm">
          I affirm that I will not take any legal action upon the hospital or any other relevant parties should there be any unfortunate outcome resulting from this decision.
        </div>
      </div>

      <!-- SIGNATURE SECTION 1: PATIENT/RELATIVE & TRANSLATOR -->
      <div class="flex sb" style="align-items:flex-start;gap:6mm;font-size:8.5pt;line-height:1.55;margin-bottom:7mm">
        <!-- LEFT: PATIENT / RELATIVE -->
        <div style="width:48%">
          <div class="ln-row" style="margin:0 0 0.5mm">
            <span class="ln-l" style="width:22mm">Signature</span><span>:</span>${F.in({ c: 'grow' })}
          </div>
          <div class="sm" style="font-style:italic;line-height:1.35;margin-bottom:2.5mm">
            <div>(*Patient/Parent/Spouse/Son/Daughter/Guardian/Relative</div>
            <div class="ln-row" style="margin:0">
              <span>State relationship:</span>${F.in({ c: 'grow' })}<span>)</span>
            </div>
          </div>

          <div class="ln-row" style="margin:0 0 1mm">
            <span class="ln-l" style="width:22mm">Address</span><span>:</span>${F.in({ c: 'grow', pt: 'address' })}
          </div>
          <div class="ln-row" style="margin:0 0 1mm">
            <span class="ln-l" style="width:22mm"></span><span>&nbsp;</span>${F.in({ c: 'grow' })}
          </div>
          <div class="ln-row" style="margin:0 0 1mm">
            <span class="ln-l" style="width:22mm">Tel. No.</span><span>:</span>${F.in({ c: 'grow', pt: 'phone' })}
          </div>
          <div class="ln-row" style="margin:0">
            <span class="ln-l" style="width:22mm">Date</span><span>:</span>${F.date({ c: 'grow' })}
          </div>
        </div>

        <!-- RIGHT: TRANSLATOR -->
        <div style="width:48%">
          <div class="ln-row" style="margin:0">
            <span class="ln-l">Signature of translator:</span>${F.in({ c: 'grow' })}
          </div>
          <div class="sm" style="margin-bottom:0.5mm">(if any)</div>
          <div class="ln-row" style="margin:0 0 2.5mm">
            <span class="ln-l">Name of translator :</span>${F.in({ c: 'grow' })}
          </div>

          <div class="ln-row" style="margin:0 0 1mm">
            <span class="ln-l" style="width:24mm">IC/ID No.</span><span>:</span>${F.in({ c: 'grow' })}
          </div>
          <div class="ln-row" style="margin:0 0 1mm">
            <span class="ln-l" style="width:24mm">Date</span><span>:</span>${F.date({ c: 'grow' })}
          </div>
          <div class="ln-row" style="margin:0">
            <span class="ln-l" style="width:24mm">Language used</span><span>:</span>${F.in({ c: 'grow' })}
          </div>
        </div>
      </div>

      <!-- SIGNATURE SECTION 2: DOCTOR & WITNESS -->
      <div class="flex sb" style="align-items:flex-start;gap:6mm;font-size:8.5pt;line-height:1.55;margin-bottom:10mm">
        <!-- LEFT: DOCTOR -->
        <div style="width:48%">
          <div class="ln-row" style="margin:0 0 2mm">
            <span class="ln-l">Signature of Doctor :</span>${F.in({ c: 'grow' })}
          </div>
          <div class="ln-row" style="margin:0 0 1mm">
            <span class="ln-l" style="width:24mm">Nama Doktor</span><span>:</span>${F.in({ c: 'grow' })}
          </div>
          <div class="ln-row" style="margin:0 0 1mm">
            <span class="ln-l" style="width:24mm">MMC/MDC No.</span><span>:</span>${F.in({ c: 'grow' })}
          </div>
          <div class="ln-row" style="margin:0 0 1mm">
            <span class="ln-l" style="width:24mm">Date</span><span>:</span>${F.date({ c: 'grow' })}
          </div>
          <div class="ln-row" style="margin:0">
            <span class="ln-l" style="width:24mm">Stamp</span><span>:</span>${F.in({ c: 'grow' })}
          </div>
        </div>

        <!-- RIGHT: WITNESS -->
        <div style="width:48%">
          <div class="ln-row" style="margin:0 0 2mm">
            <span class="ln-l">Signature of witness:</span>${F.in({ c: 'grow' })}
          </div>
          <div class="ln-row" style="margin:0 0 1mm">
            <span class="ln-l" style="width:25mm">Name of witness</span><span>:</span>${F.in({ c: 'grow' })}
          </div>
          <div class="ln-row" style="margin:0 0 1mm">
            <span class="ln-l" style="width:25mm">IC/ID No.</span><span>:</span>${F.in({ c: 'grow' })}
          </div>
          <div class="ln-row" style="margin:0 0 1mm">
            <span class="ln-l" style="width:25mm">Designation</span><span>:</span>${F.in({ c: 'grow' })}
          </div>
          <div class="ln-row" style="margin:0">
            <span class="ln-l" style="width:25mm">Date</span><span>:</span>${F.date({ c: 'grow' })}
          </div>
        </div>
      </div>

      <!-- FOOTER -->
      <div style="border-top:2.5px solid #000;padding-top:1.5mm;font-size:7.5pt">
        <div class="flex sb">
          <span>*Delete as appropriate</span>
          <span>m/s 1/1</span>
        </div>
      </div>`);
    }

    NFHPD.register({
        id: 'akasia-testimonial-letter-of-refusal-of-treatment-procedure',
        folder: 'akasia', order: 14,
        name: 'TESTIMONIAL LETTER OF REFUSAL OF TREATMENT/PROCEDURE',
        icon: 'file-x',
        code: 'PER/REFUSE/2016', orient: 'portrait',
        render: () => page1()
    });
    
})();
